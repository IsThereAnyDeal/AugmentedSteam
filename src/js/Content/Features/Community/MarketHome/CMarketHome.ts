import CCommunityBase from "../CCommunityBase";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import type {ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import FMarketStats from "@Content/Features/Community/MarketHome/FMarketStats";
import FMarketLowestPrice from "@Content/Features/Community/MarketHome/FMarketLowestPrice";
import FHighlightMarketItems from "@Content/Features/Community/MarketHome/FHighlightMarketItems";
import FSoldAmountLastDay from "@Content/Features/Community/MarketHome/FSoldAmountLastDay";

export const enum MarketPage {
    Listing,
    Other
}

export default class CMarketHome extends CCommunityBase {

    onPageNav: ASEventHandler<void> = new ASEventHandler<void>();
    onPageUpdate: ASEventHandler<void> = new ASEventHandler<void>();

    currentPage: MarketPage = MarketPage.Other;
    #currentUrl: string = "";

    appid: number = 0;
    marketHash: string = "";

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

    #handlePageNav(): void {
        if (this.#currentUrl === window.location.href) {
            return;
        }

        this.#currentUrl = window.location.href;
        let m;
        if ((m = this.#currentUrl.match(/\/market\/listings\/(\d+)\/([^\/]+)/))) {
            this.currentPage = MarketPage.Listing;
            this.appid = Number(m[1]);
            this.marketHash = m[2]!;
        } else {
            this.currentPage = MarketPage.Other;
            this.appid = 0;
            this.marketHash = "";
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
    const context = new CMarketHome(params);

    await features(context, [
        ...commonFeatures(),
        FMarketStats,
        FMarketLowestPrice,
        FHighlightMarketItems,
        FSoldAmountLastDay,

    ]);
}
