import RequestData from "@Content/Modules/Data/RequestData";
import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";
import SteamFacade from "@Content/Facades/SteamFacade";
import type {MarketInfo} from "@Content/Features/Community/Inventory/CInventory";
import Settings from "@Core/Storage/Settings.svelte";

interface IPriceResponse {
    low: number,
    high: number,
    lowFormatted: string
    highFormatted: string
}

interface IOrderBookData {
    amtMaxBuyOrder: number,
    amtMinSellOrder: number,
    eCurrency: number
}

interface IOrderBookPayload {
    success: boolean,
    data: IOrderBookData
}

type IOrderBookResponse = IOrderBookPayload | {data: IOrderBookPayload};

export function parseOrderBookResponse(response: IOrderBookResponse): IOrderBookPayload|null {
    // Steam currently wraps the orderbook payload in an outer `data` property.
    const orderbook = "success" in response ? response : response.data;
    return orderbook.success ? orderbook : null;
}

export default class MarketPrices {

    private readonly info: MarketInfo;
    private readonly _promise: Promise<IPriceResponse|null>;

    constructor(marketInfo: MarketInfo) {
        this.info = marketInfo;
        this._promise = this.fetchPrices();
    }

    private async fetchPrices(): Promise<IPriceResponse|null> {
        const globalId = this.info.globalId;
        const hashName = this.info.hashName;
        const walletCurrency = this.info.walletCurrency;

        const response = await RequestData.getJson<IOrderBookResponse>(
            `https://steamcommunity.com/market/orderbook?q=Load&qp=${encodeURIComponent(JSON.stringify([globalId,hashName]))}`
        );
        const orderbook = parseOrderBookResponse(response);
        if (!orderbook) {
            return null;
        }

        let priceLow = Number(orderbook.data.amtMaxBuyOrder);
        let priceHigh = Number(orderbook.data.amtMinSellOrder);

        if (priceHigh > 0) {
            const diff = Settings.quickinv_diff;
            priceHigh = Math.max((priceHigh / 100) + Number(diff), 0);
            priceHigh = Number(priceHigh.toFixed(2)) * 100;
        }

        const currencyCode = CurrencyManager.currencyIdToCode(orderbook.data.eCurrency); // walletCurrency?
        return await SteamFacade.getMarketPrices(
            priceLow,
            priceHigh,
            currencyCode,
            this.info.publisherFee
        );
    }

    get promise(): Promise<IPriceResponse|null> {
        return this._promise;
    }
}
