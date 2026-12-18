import self_ from "./FBackgroundPreviewLink.svelte";
import Feature from "@Content/Modules/Context/Feature";
import {mount, unmount} from "svelte";
import dynamicNode from "@Content/Modules/DOM/DynamicNode";
import SelectorMap from "@Content/SelectorMap";
import CMarket, {EItemClass, MarketPage} from "@Content/Features/Community/Market/CMarket";
import Settings from "@Core/Storage/Settings.svelte";

export default class FBackgroundPreviewLink extends Feature<CMarket> {

    #mounted: self_|null = null;

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (!this.context.user.isSignedIn) {
            this.message("Not signed in");
            return;
        }

        this.context.onPageNav.subscribe(() => this.#onPageNav())
    }

    #unmount(): void {
        if (this.#mounted) {
            unmount(this.#mounted);
            this.#mounted = null;
            this.message("Unmounted");
        }
    }

    async #onPageNav(): Promise<void> {
        if (this.context.currentPage !== MarketPage.Listing) {
            this.message("Non-listing page");
            this.#unmount();
            return;
        }

        if (this.context.appid !== 753) {
            this.message("Wrong app type");
            return;
        }

        if (this.context.itemClass === null
          || this.context.itemClass !== String(EItemClass.Background)) {
            this.message(`Wrong or unknown item class (${this.context.itemClass})`);
            return;
        }

        const url = this.context.item?.icon_url;
        if (!url) {
            this.message("Image not found");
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
        }) as self_;
        this.message("Mounted");
    }
}
