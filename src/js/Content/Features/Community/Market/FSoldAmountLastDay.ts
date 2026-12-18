import self_ from "./FSoldAmountLastDay.svelte";
import Feature from "@Content/Modules/Context/Feature";
import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";
import RequestData from "@Content/Modules/Data/RequestData";
import SelectorMap from "@Content/SelectorMap";
import {mount, unmount} from "svelte";
import CMarket, {MarketPage} from "@Content/Features/Community/Market/CMarket";
import Settings from "@Core/Storage/Settings.svelte";

export default class FSoldAmountLastDay extends Feature<CMarket> {

    #mounted: self_|null = null;

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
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
        const target = document.querySelector<HTMLElement>(SelectorMap.market.listing.sellColumn);
        if (!target || this.context.currentPage !== MarketPage.Listing) {
            this.message("Non-listing page");
            this.#unmount();
            return;
        }

        if (this.#mounted && this.#mounted.isConnected()) {
            this.message("Already mounted");
            return;
        }
        const country = this.context.user.storeCountry;
        const currencyNumber = CurrencyManager.getCurrencyInfo(CurrencyManager.storeCurrency).id;

        const data = await RequestData.getJson<{
            success?: boolean,
            volume?: number
        }>(`https://steamcommunity.com/market/priceoverview/?appid=${this.context.appid}&country=${country}&currency=${currencyNumber}&market_hash_name=${this.context.marketHash}`);

        if (!data.success) {
            throw new Error("Failed to load data");
        }

        this.#unmount();
        this.#mounted = mount(self_, {
            target,
            props: {
                volume: data.volume ?? 0
            }
        }) as self_;
        this.message("Mounted");
    }
}
