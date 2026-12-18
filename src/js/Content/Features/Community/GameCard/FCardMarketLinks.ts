import type CGameCard from "@Content/Features/Community/GameCard/CGameCard";
import Feature from "@Content/Modules/Context/Feature";
import Price from "@Content/Modules/Currency/Price";
import CommunityUtils from "@Content/Modules/Community/CommunityUtils";
import CardLowestPrice from "@Content/Features/Community/GameCard/Components/CardLowestPrice.svelte";
import BadgeCompletion from "@Content/Features/Community/GameCard/Components/BadgeCompletion.svelte";
import {mount} from "svelte";
import RequestData from "@Content/Modules/Data/RequestData";
import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";
import SessionCacheApiFacade from "@Content/Facades/SessionCacheApiFacade";
import Settings from "@Core/Storage/Settings.svelte";

export interface TMarketSearchAsset {
    asset_description: {
        market_hash_name: string,
        market_name: string,
        name: string,

    },
    strHash: string,
    strMinSellSubtotal: string,
}

export interface TMarketSearchPriceMap {
    data: {
        eResult: number,
        results: TMarketSearchAsset[]
    }
}

export default class FCardMarketLinks extends Feature<CGameCard> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (this.context.saleAppids.includes(this.context.appid)) {
            return;
        }

        // TODO fetch automatically or on demand?
        const assets = this.fetchPricesMap();

        let badgeCompletion: BadgeCompletion|null = null;
        if (CommunityUtils.userIsOwner(this.context.user)) {
            const target = document.querySelector(".badge_content.gamecard_details");
            if (target) {
                badgeCompletion = mount(BadgeCompletion, {target}) as BadgeCompletion;
            }
        }

        const costMap = new Map<string, Price|null>();

        for (const node of document.querySelectorAll(".badge_card_set_card")) {
            let cardName = node
                .querySelector<HTMLElement>(".badge_card_set_text")!.textContent!
                .replace(/&amp;/g, "&")
                .replace(/\(\d+\)/g, "")
                .trim();

            const isUnowned = node.classList.contains("unowned");

            if (isUnowned) {
                costMap.set(cardName, null);
            }

            mount(CardLowestPrice, {
                target: node,
                props: {
                    appid: this.context.appid,
                    cardName,
                    foil: this.context.isFoil,
                    assets,
                    onprice: (price: Price) => {
                        if (isUnowned && badgeCompletion) {
                            costMap.set(cardName, price);
                            badgeCompletion.update(costMap);
                        }
                    }
                }
            });
        }
    }

    async fetchPricesMap(): Promise<TMarketSearchAsset[]|null> {
        const currency = CurrencyManager.storeCurrency;
        const currencyInfo = CurrencyManager.getCurrencyInfo(currency);
        const lang = this.context.language?.name;

        const params = [{
            appid: 753,
            filters: {
                item_class: ["item_class_2","item_class_5"], // trading card, booster pack
                Game: [`app_${this.context.appid}`]},
                price: {eCurrency: currencyInfo.id},
                accessoryFilters: {},
                sort: 4,
                direction: 2,
                start: 0
        }];

        const url = new URL("https://steamcommunity.com/market/actions");
        url.searchParams.set("q", "Search");
        url.searchParams.set("qp", JSON.stringify(params));
        if (lang) {
            url.searchParams.set("l", lang);
        }

        const cachePrefix = "cards";
        const cacheKey = url.toString();
        const cached = await SessionCacheApiFacade.get<TMarketSearchAsset[]>(cachePrefix, cacheKey);
        if (cached) {
            this.message("Prices fetched from cache");
            return cached;
        }

        try {
            const response = await RequestData.getJson<TMarketSearchPriceMap>(url);
            if (response.data.eResult === 1) {
                this.message("Prices fetched from market");
                SessionCacheApiFacade.set(cachePrefix, cacheKey, response.data.results);
                return response.data.results;
            }
        } catch (e) {
            console.error(e);
        }

        // TODO should cache unsuccsseful requests too?
        return null;
    }
}
