import self_ from "./FBadgePageLink.svelte";
import Feature from "@Content/Modules/Context/Feature";
import {mount, unmount} from "svelte";
import dynamicNode from "@Content/Modules/DOM/DynamicNode";
import SelectorMap from "@Content/SelectorMap";
import CMarketHome, {EItemClass, MarketPage} from "@Content/Features/Community/MarketHome/CMarketHome";

export default class FBadgePageLink extends Feature<CMarketHome> {

    #mounted: self_|null = null;

    override async isEnabled(): Promise<boolean> {
        // FIXME setting
        return true;
    }

    override async apply(): Promise<string|null> {
        if (!this.context.user.isSignedIn) {
            return "Not signed in";
        }

        this.context.onPageNav.subscribe(() => this.#onPageNav())
        return null;
    }

    #unmount(): void {
        if (this.#mounted) {
            console.log("FBadgePageLink unmounting");
            unmount(this.#mounted);
            this.#mounted = null;
        }
    }

    async #onPageNav(): Promise<void> {
        if (this.context.currentPage !== MarketPage.Listing) {
            this.#unmount();
            return;
        }

        if (this.context.appid !== 753) {
            // return "Wrong app type";
            console.log("Wrong app type");
            return;
        }

        if (this.context.itemClass === null
            || ![String(EItemClass.Card), String(EItemClass.BoosterPack)].includes(this.context.itemClass)) {
            // return `Wrong or unknown item class (${this.context.itemClass})`;
            console.log(`Wrong or unknown item class (${this.context.itemClass})`);
            return;
        }

        const gameAppId = parseInt(this.context.marketHash);
        if (!gameAppId) {
            // return "Didn't find game appid";
            return;
        }

        let isFoil: boolean = false;
        for (const tag of this.context.item?.tags ?? []) {
            if (tag.category === "cardborder") {
                isFoil = tag.internal_name === "cardborder_1";
                break;
            }
        }

        const target = await dynamicNode<HTMLElement>({
            // main content box, second column, trying to add button below "Add to Watchlist"
            selector: () => document.querySelector(SelectorMap.market.listing.addToWatchlistBox)
        });

        this.#unmount();
        this.#mounted = mount(self_, {
            target,
            props: {
                gameAppId,
                isFoil
            }
        });
        console.log("FBadgePageLink mounted");
    }
}
