import self_ from "./FMyTradeOffersLink.svelte";
import CTradeOffer from "@Content/Features/Community/TradeOffer/CTradeOffer";
import Feature from "@Content/Modules/Context/Feature";
import {MountTargetError} from "@Core/Errors/Errors";
import {mount} from "svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FMyTradeOffersLink extends Feature<CTradeOffer> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        const target = document.querySelector(".error_page_links");
        if (!target) {
            throw new MountTargetError();
        }

        mount(self_, { target });
    }
}
