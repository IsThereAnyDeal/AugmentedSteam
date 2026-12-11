import Feature from "@Content/Modules/Context/Feature";
import FHighlightsTags from "../../Common/FHighlightsTags";
import Settings from "@Options/Data/Settings";
import type CMarketSearch from "@Content/Features/Community/MarketSearch/CMarketSearch";
import InventoryApiFacade from "@Content/Modules/Facades/InventoryApiFacade";
import HighlightsTagsUtils from "@Content/Modules/Highlights/HighlightsTagsUtils";

const OWNED_CLASS = "es_highlighted_owned";

export default class FHighlightMarketItems extends Feature<CMarketSearch> {

    private timer: number|undefined;

    override checkPrerequisites(): boolean{
        return Settings.highlight_owned && this.context.user.isSignedIn;
    }

    override apply(): void {
        // Results are rendered by the page and its nodes get reused when the list changes,
        // so watch for added nodes as well as for changed links
        new MutationObserver(() => {
            window.clearTimeout(this.timer);
            this.timer = window.setTimeout(() => this.callback(), 300);
        }).observe(document.body, {
            "childList": true,
            "subtree": true,
            "attributes": true,
            "attributeFilter": ["href"]
        });

        this.callback();
    }

    private findItems(): Map<HTMLElement, string> {
        const items: Map<HTMLElement, string> = new Map();

        for (const link of document.querySelectorAll<HTMLAnchorElement>("a[href*='/market/listings/753/']")) {
            // The links are `display: contents`, the visible result is their first child
            const node = link.firstElementChild;
            if (!(node instanceof HTMLElement)) { continue; }

            try {
                items.set(node, decodeURIComponent(link.pathname.split("/").pop()!));
            } catch {
                // malformed URI, skip
            }
        }

        return items;
    }

    private async callback(): Promise<void> {
        const items = this.findItems();
        if (items.size === 0) { return; }

        const hashNames: string[] = Array.from(new Set(items.values()));
        const ownedStatus = await InventoryApiFacade.hasItem(hashNames, this.context.user.steamId);

        for (const [node, hashName] of items.entries()) {
            const isHighlighted = node.classList.contains(OWNED_CLASS);

            if (ownedStatus[hashName]) {
                if (!isHighlighted) {
                    HighlightsTagsUtils.highlightOwned([node]);
                }
            } else if (isHighlighted) {
                // The node was reused for a different item
                node.classList.remove("es_highlighted", OWNED_CLASS);
            }
        }
    }
}
