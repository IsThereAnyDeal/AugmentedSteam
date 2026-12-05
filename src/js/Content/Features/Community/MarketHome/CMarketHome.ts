import CCommunityBase from "../CCommunityBase";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import type {ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import communityFeatures from "@Content/Features/Community/communityFeatures";
import FMarketStats from "@Content/Features/Community/MarketHome/FMarketStats";
import FMarketLowestPrice from "@Content/Features/Community/MarketHome/FMarketLowestPrice";

export default class CMarketHome extends CCommunityBase {

    onPageUpdate: ASEventHandler<void> = new ASEventHandler<void>();

    constructor(params: ContextParams) {
        super(params);

        const observer = new MutationObserver(() => {
            this.onPageUpdate.dispatch();
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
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
        FMarketLowestPrice,
    ]);
}
