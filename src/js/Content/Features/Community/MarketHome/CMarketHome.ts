import CCommunityBase from "../CCommunityBase";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import type {ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import communityFeatures from "@Content/Features/Community/communityFeatures";
import FMarketStats from "@Content/Features/Community/MarketHome/FMarketStats";

export default class CMarketHome extends CCommunityBase {

    public onMarketListings: ASEventHandler<void> = new ASEventHandler<void>();

    constructor(params: ContextParams) {
        super(params);

//        // If there are page controls, observe the listings because Steam refreshes them after selecting a page size option
//        if (document.getElementById("tabContentsMyActiveMarketListings_ctn") !== null) {
//            new MutationObserver(() => {
//                this.onMarketListings.dispatch();
//            }).observe(
//                document.getElementById("tabContentsMyListings")!,
//                {"childList": true}
//            );
//        }
//
//        this.onMarketListings.dispatch();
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
        ...communityFeatures(),
        FMarketStats,
//            FHideActiveListings,
//            FMarketSort,
//            FPopularRefreshToggle,
//            FMarketLowestPrice,
        ]
    );
}
