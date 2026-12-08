import self_ from "./FBackgroundPreviewLink.svelte";
import Feature from "@Content/Modules/Context/Feature";
import {mount, unmount} from "svelte";
import dynamicNode from "@Content/Modules/DOM/DynamicNode";
import SelectorMap from "@Content/SelectorMap";
import CMarketHome, {EItemClass, MarketPage} from "@Content/Features/Community/MarketHome/CMarketHome";

export default class FBackgroundPreviewLink extends Feature<CMarketHome> {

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
            console.log("FBackgroundPreviewLink unmounting");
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
            return;
        }

        if (this.context.itemClass === null
          || this.context.itemClass !== String(EItemClass.Background)) {
            // return `Wrong or unknown item class (${this.context.itemClass})`;
            return;
        }

        const url = this.context.item?.icon_url;
        if (!url) {
            // return "Image not found";
            return;
        }

        const target = await dynamicNode<HTMLElement>({
            // main content box, second column, trying to add button below "Add to Watchlist"
            selector: () => document.querySelector(SelectorMap.market.listing.addToWatchlistBox)
        });


        this.#unmount();
        this.#mounted = mount(self_, {
            target,
            props: {
                profileUrl: this.context.user.profileUrl,
                background: "/economy/image/"+url
            }
        });
        console.log("FBackgroundPreviewLink mounted");
    }
}
