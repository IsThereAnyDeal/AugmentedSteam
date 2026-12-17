import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";
import InventoryApiFacade from "@Content/Facades/InventoryApiFacade";
import SelectorMap from "@Content/SelectorMap";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import HighlightsTagsUtils2, {EHighlightStyle} from "@Content/Modules/Highlights/HighlightsTagsUtils2";
import CMarket, {MarketPage} from "@Content/Features/Community/Market/CMarket";

export default class FHighlightMarketItems extends Feature<CMarket> {

    #highlighter: HighlightsTagsUtils2;
    #observer: MutationObserver|null = null;

    constructor(context: CMarket) {
        super(context);
        this.#highlighter = new HighlightsTagsUtils2();
    }

    override async isEnabled(): Promise<boolean> {
        return Settings.highlight_owned;
    }

    override async apply(): Promise<void> {
        this.#highlighter.insertStyles();
        this.#insertBadgeStyles();

        this.context.onPageUpdate.subscribe(() => this.#observe(), true);
    }

    #disconnect(): void {
        if (this.#observer) {
            this.#observer.disconnect();
            this.#observer = null;
            this.message("Disconnected");
        }
    }

    #observe(): void {
        if (![MarketPage.Home, MarketPage.Search].includes(this.context.currentPage)) {
            this.#disconnect();
            return;
        }

        const results = document.querySelector<HTMLElement>(SelectorMap.market.search.container);
        if (!results) {
            this.#disconnect();
            return;
        }

        if (results.dataset.asObserved) {
            return;
        }
        results.dataset.asObserved = "1";
        this.#disconnect();

        this.#observer = new MutationObserver(() => {
            this.#callback();
        });
        this.#observer.observe(results, {
            childList: true,
            subtree: true
        });

        this.#callback();
        this.message("Observing");
    }


    async #callback(): Promise<void> {
        const hashNamesMap: Map<string, HTMLElement> = new Map();

        for (const node of document.querySelectorAll<HTMLAnchorElement>("a")) {
            const url = new URL(node.href);

            if (/\/market\/listings\/753/.test(url.pathname)) {
                const m = url.pathname.match(/\/market\/listings\/753\/(.+)/)!;
                const hashName = decodeURIComponent(m[1]!);
                hashNamesMap.set(hashName, node);
            }
        }

        if (hashNamesMap.size === 0) { return; }

        const hashNames: string[] = Array.from(hashNamesMap.keys());
        const counts = await InventoryApiFacade.getItemCounts(hashNames);

        for (const [hashName, node] of hashNamesMap.entries()) {
            if (node.children.length === 0) { continue; }

            const card = node.children[0] as HTMLElement;
            const count = counts[hashName] ?? 0;

            if (count > 0) {
                this.#highlighter.highlight(["owned"], EHighlightStyle.Outline, card);
                card.dataset.asOwnedCount = String(count);
            } else {
                // the page reuses nodes, the card might have shown a different item before
                delete card.dataset.asOwnedCount;
            }
        }
    }

    #insertBadgeStyles(): void {
        DOMHelper.insertCSS(`
            [data-as-owned-count] {
                position: relative;
            }
            [data-as-owned-count]::after {
                content: "×" attr(data-as-owned-count);
                position: absolute;
                top: -1px;
                right: -1px;
                z-index: 2;
                padding: 1px 5px;
                border-radius: 0 0 0 2px;
                background: ${Settings.highlight_owned_color};
                color: var(--color-text-body-title, #fff);
                pointer-events: none;
                font-weight: var(--font-weight-heavy, bold);
                font-size: 12px;
                text-shadow: 0 0 4px #1f242c;
            }
        `);
    }
}
