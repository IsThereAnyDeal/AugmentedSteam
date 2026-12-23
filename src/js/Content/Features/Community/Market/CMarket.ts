import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import Context, {type ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import FMarketStats from "@Content/Features/Community/Market/FMarketStats";
import FHighlightMarketItems from "@Content/Features/Community/Market/FHighlightMarketItems";
import FSoldAmountLastDay from "@Content/Features/Community/Market/FSoldAmountLastDay";
import RequestData from "@Content/Modules/Data/RequestData";
import FBadgePageLink from "@Content/Features/Community/Market/FBadgePageLink";
import FBackgroundPreviewLink from "@Content/Features/Community/Market/FBackgroundPreviewLink";

export const enum MarketPage {
    Home,
    Search,
    Listing,
    Other
}

export const enum EItemClass {
    Card = "item_class_2",
    Background = "item_class_3",
    BoosterPack = "item_class_5"
}

// partial, derived from CEconItem_Description
export interface TCEconItem_Description {
    appid: number,
    icon_url: string,
    icon_url_large: string,
    market_fee_app: number,
    market_hash_name: string,
    tags: Array<{
        category: string,
        internal_name: string
    }>
}

export default class CMarket extends Context {

    onPageNav: ASEventHandler<void> = new ASEventHandler<void>();
    onPageUpdate: ASEventHandler<void> = new ASEventHandler<void>();

    currentPage: MarketPage = MarketPage.Other;
    #currentUrl: string = "";

    appid: number = 0;
    marketHash: string = "";
    item: TCEconItem_Description|null = null;
    itemClass: string|null = null;

    constructor(params: ContextParams) {
        super(params);

        this.#handlePageNav();

        const observer = new MutationObserver(() => {
            this.#handlePageNav();
            this.onPageUpdate.dispatch();
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    async #fetchItemDescription(appid: number, marketHash: string): Promise<TCEconItem_Description|null> {
        // marketHash comes from the page url, so it's still percent-encoded
        const query = JSON.stringify([appid, decodeURIComponent(marketHash)]);
        const response = await RequestData.getJson<{data: TCEconItem_Description}>(
            `https://steamcommunity.com/market/actions?q=QueryDescription&qp=${encodeURIComponent(query)}`
        );
        return response?.data ?? null;
    }

    async #handlePageNav(): Promise<void> {
        if (this.#currentUrl === window.location.href) {
            return;
        }

        this.currentPage = MarketPage.Other;
        this.appid = 0;
        this.marketHash = "";
        this.item = null;
        this.itemClass = null;

        this.#currentUrl = window.location.href;
        const currentUrl = new URL(this.#currentUrl);

        let m;
        if (currentUrl.pathname.match(/\/market\/?$/)) {
            this.currentPage = MarketPage.Home;
        } else if (currentUrl.pathname.match(/\/search\/?$/)) {
            this.currentPage = MarketPage.Search;
        } else if ((m = currentUrl.pathname.match(/\/market\/listings\/(\d+)\/([^\/]+)/))) {
            this.currentPage = MarketPage.Listing;
            this.appid = Number(m[1]);
            this.marketHash = m[2]!;
            try {
                this.item = await this.#fetchItemDescription(this.appid, this.marketHash);
                for (const tag of this.item?.tags ?? []) {
                    if (tag.category === "item_class") {
                        this.itemClass = tag.internal_name ?? null;
                        break;
                    }
                }
            } catch (e) {
                console.error(e);
                this.item = null;
                this.itemClass = null;
            }
        }
        this.onPageNav.dispatch();

        console.log("Page", this.currentPage, this.#currentUrl);
    }
}

/**
 * @contentScript
 * @match *://steamcommunity.com/market
 * @match *://steamcommunity.com/market/*
 */
export async function run(): Promise<void> {
    const params = await bootstrapReact();
    const context = new CMarket(params);

    await features(context, [
        ...commonFeatures(),
        FMarketStats,
        // FMarketLowestPrice,
        FHighlightMarketItems,
        FSoldAmountLastDay,
        FBadgePageLink,
        FBackgroundPreviewLink
    ]);
}
