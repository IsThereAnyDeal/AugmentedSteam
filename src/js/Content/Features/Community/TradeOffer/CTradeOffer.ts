import Context from "../../../Modules/Context/Context";
import {bootstrap, EBootstrapMode, features} from "@Content/bootstrap";
import FMyTradeOffersLink from "@Content/Features/Community/TradeOffer/FMyTradeOffersLink";
import FCountTradeItems from "@Content/Features/Community/TradeOffer/FCountTradeItems";

export default class CTradeOffer extends Context {}

/**
 * @contentScript
 * @match *://steamcommunity.com/tradeoffer/*
 */
export async function run(): Promise<void> {
    const params = await bootstrap({mode: EBootstrapMode.LegacyHeadless});
    const context = new CTradeOffer(params);

    const isErrorPage = document.querySelector(".error_page_links") !== null;

    await features(context, [
        ...(isErrorPage
            ? [FMyTradeOffersLink]
            : [FCountTradeItems])
        ]
    );
}
