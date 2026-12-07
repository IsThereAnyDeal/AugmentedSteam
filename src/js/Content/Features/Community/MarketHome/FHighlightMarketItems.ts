import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Options/Data/Settings";
import InventoryApiFacade from "@Content/Facades/InventoryApiFacade";
import SelectorMap from "@Content/SelectorMap";
import HighlightsTagsUtils2, {EHighlightStyle} from "@Content/Modules/Highlights/HighlightsTagsUtils2";
import type CMarketHome from "@Content/Features/Community/MarketHome/CMarketHome";

export default class FHighlightMarketItems extends Feature<CMarketHome> {

    #highlighter: HighlightsTagsUtils2;
    #observer: MutationObserver|null = null;

    constructor(context: CMarketHome) {
        super(context);
        this.#highlighter = new HighlightsTagsUtils2();
    }

    override async isEnabled(): Promise<boolean> {
        return Settings.highlight_owned;
    }

    override async apply(): Promise<string|null> {
        this.#highlighter.insertStyles();

        this.context.onPageUpdate.subscribe(() => this.#observe(), true);
        return null;
    }

    #disconnect(): void {
        if (this.#observer) {
            this.#observer.disconnect();
            this.#observer = null;
        }
    }

    #observe(): void {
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
        const ownedStatus = await InventoryApiFacade.hasItem(hashNames);

        for (const [hashName, node] of hashNamesMap.entries()) {
            if (ownedStatus[hashName]) {
                this.#highlighter.highlight(["owned"], EHighlightStyle.Outline, node.children[0] as HTMLElement);
            }
        }
    }
}
