import self_ from "./FSoldAmountLastDay.svelte";
import Feature from "@Content/Modules/Context/Feature";
import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";
import RequestData from "@Content/Modules/Data/RequestData";
import SelectorMap from "@Content/SelectorMap";
import {mount, unmount} from "svelte";
import CMarketHome, {MarketPage} from "@Content/Features/Community/MarketHome/CMarketHome";

export default class FSoldAmountLastDay extends Feature<CMarketHome> {

    #mounted: self_|null = null;

    override async isEnabled(): Promise<boolean> {
        // FIXME setting
        return true;
    }

    override async apply(): Promise<string|null> {
        this.context.onPageNav.subscribe(() => this.#onPageNav(), true)
        return null;
    }

    #unmount(): void {
        if (this.#mounted) {
            console.log("FSoldAmountLastDay unmounting");
            unmount(this.#mounted);
            this.#mounted = null;
        }
    }

    async #onPageNav(): Promise<void> {
        const target = document.querySelector<HTMLElement>(SelectorMap.market.listing.sellColumn);
        if (!target || this.context.currentPage !== MarketPage.Listing) {
            this.#unmount();
            return;
        }

        if (this.#mounted && this.#mounted.isConnected()) {
            console.log("FSoldAmountLastDay already mounted");
            return;
        }
        this.#unmount();
        const country = this.context.user.storeCountry;
        const currencyNumber = CurrencyManager.getCurrencyInfo(CurrencyManager.storeCurrency).id;

        const data = await RequestData.getJson<{
            success?: boolean,
            volume?: number
        }>(`https://steamcommunity.com/market/priceoverview/?appid=${this.context.appid}&country=${country}&currency=${currencyNumber}&market_hash_name=${this.context.marketHash}`);

        if (!data.success) {
            throw new Error("Failed to load data");
        }

        console.log("FSoldAmountLastDay mounting");
        this.#mounted = mount(self_, {
            target,
            props: {
                volume: data.volume ?? 0
            }
        });
    }
}
