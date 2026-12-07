import Settings from "@Options/Data/Settings";
import type CMarketHome from "@Content/Features/Community/MarketHome/CMarketHome";
import Feature from "@Content/Modules/Context/Feature";
import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";
import RequestData from "@Content/Modules/Data/RequestData";
import Errors from "@Core/Errors/Errors";
import {mount, unmount} from "svelte";
import SelectorMap from "@Content/SelectorMap";
import MarketLowestPriceTooltip
    from "@Content/Features/Community/MarketHome/Components/MarketLowestPriceTooltip.svelte";

export default class FMarketLowestPrice extends Feature<CMarketHome> {

    readonly #loadedMarketPrices: Map<string, string> = new Map();
    #timeout: boolean = false; // Whether the user has been timed-out

    #hoverNode: HTMLAnchorElement|null = null;
    #tooltip: MarketLowestPriceTooltip|null = null;

    override async isEnabled(): Promise<boolean> {
        return Settings.showlowestmarketprice
    }

    override async apply(): Promise<string|null> {
        this.#callback();
        this.context.onPageUpdate.subscribe(() => {
            this.#callback();
        });
        return null;
    }

    #getTooltip(): MarketLowestPriceTooltip {
        if (!this.#tooltip || !this.#tooltip.isMounted()) {
            if (this.#tooltip) {
                unmount(this.#tooltip);
            }
            this.#tooltip = mount(MarketLowestPriceTooltip, {
                target: document.body
            });
        }
        return this.#tooltip;
    }

    #callback(): void {
        const firstListingNodes = document.querySelectorAll<HTMLAnchorElement>(
            `${SelectorMap.market.sell.listingTable}:not([data-as-events]):has(${SelectorMap.market.sell.listingLink})`
        );
        for (const node of firstListingNodes) {
            this.#registerEvents(node);
        }
    }

    #registerEvents(listingsNode: HTMLElement): void {
        this.#getTooltip().hide();

        listingsNode.dataset.asEvents = "1";
        listingsNode.addEventListener("mouseover", (e: MouseEvent) => {
            if (!e.target) {
                return;
            }

            const target = e.target as HTMLElement;
            const anchor = target.closest<HTMLAnchorElement>(SelectorMap.market.sell.listingLink);
            if (!anchor) {
                this.#hoverNode = null;
                this.#getTooltip().hide();
                return;
            }

            if (anchor === this.#hoverNode) {
                return;
            }

            const m = anchor.href.match(/market\/listings\/(\d+)\/([^\/]+)/);
            if (m) {
                const appid = m[1]!;
                const marketHashName = m[2]!
                this.#hoverNode = anchor;
                this.#getTooltip().show(target, this.#getLowestPrice(appid, marketHashName));
            }
        });
        listingsNode.addEventListener("mouseleave", () => {
            this.#hoverNode = null;
            this.#getTooltip().hide();
        });
    }

    async #getLowestPrice(appid: string, marketHashName: string): Promise<string> {
        if (this.#loadedMarketPrices.has(marketHashName)) {
            return this.#loadedMarketPrices.get(marketHashName)!;
        }

        if (this.#timeout) {
            return "timeout";
        }

        try {
            const url = new URL("https://steamcommunity.com/market/priceoverview/");
            url.searchParams.set("country", this.context.user.storeCountry);
            url.searchParams.set("currency", String(CurrencyManager.getCurrencyInfo(CurrencyManager.storeCurrency).id));
            url.searchParams.set("appid", appid);
            url.searchParams.set("market_hash_name", marketHashName);

            const result = await RequestData.getJson<{
                success?: boolean,
                lowest_price?: string
            }>(url);

            if (!result || !result.success) {
                return "error";
            }

            const data = result.lowest_price ?? "nodata";
            this.#loadedMarketPrices.set(marketHashName, data);
            return data;
        } catch (e) {
            if (e instanceof Errors.HTTPError && e.code === 429) {
                if (!this.#timeout) {
                    setTimeout(() => {
                        this.#timeout = false;
                    }, 30000)
                    this.#timeout = true;
                }
                return "timeout";
            } else {
                console.error("Failed to retrieve price overview for item '%s'", decodeURIComponent(marketHashName));
                return "error";
            }
        }
    }
}
