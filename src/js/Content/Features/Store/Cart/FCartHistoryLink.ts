import {L} from "@Core/Localization/Localization";
import {__shoppingCartHistory} from "@Strings/_strings";
import HTML from "@Core/Html/Html";
import Feature from "@Content/Modules/Context/Feature";
import type Context from "@Content/Modules/Context/Context";
import dynamicNode from "@Content/Modules/DOM/DynamicNode";
import SelectorMap from "@Content/SelectorMap";
import Settings from "@Core/Storage/Settings.svelte";

export default class FCartHistoryLink extends Feature<Context> {

    public override async isEnabled(): Promise<boolean> {
        return Settings.misc_store;
    }

    override async apply(): Promise<void> {
        const anchor = await dynamicNode({
            selector: () => document.querySelector<HTMLElement>(SelectorMap.store.cart.yourShoppingCartBreadcrumb)
        });

        HTML.beforeEnd(anchor,
            `&nbsp;>&nbsp;<a href="https://help.steampowered.com/accountdata/ShoppingCartHistory" target="_blank">
                ${L(__shoppingCartHistory)}
            </a>`
        );
    }
}
