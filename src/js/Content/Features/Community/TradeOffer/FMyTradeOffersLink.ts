import self_ from "./FMyTradeOffersLink.svelte";
import CTradeOffer from "@Content/Features/Community/TradeOffer/CTradeOffer";
import Feature from "@Content/Modules/Context/Feature";
import {MountTargetError} from "@Core/Errors/Errors";
import {mount} from "svelte";

export default class FMyTradeOffersLink extends Feature<CTradeOffer> {

    override async isEnabled(): Promise<boolean> {
        // FIXME settings
        return true;
    }

    override async apply(): Promise<string|null> {
        const target = document.querySelector(".error_page_links");
        if (!target) {
            throw new MountTargetError();
        }

        mount(self_, { target });
        return null;
    }
}
