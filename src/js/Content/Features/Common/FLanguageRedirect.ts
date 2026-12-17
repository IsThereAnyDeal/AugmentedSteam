import Context from "@Content/Modules/Context/Context";
import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";

/**
 * Some pages modify URL after they are loaded. If we check URL during feature apply, we might already
 * get modified URL.
 *
 * For example, wishlist with ?l= param removes query params after load but respects the param. With this,
 * we try to check the earliest location possible.
 */
const earlyHref = window.location.href;

export default class FLanguageRedirect extends Feature<Context> {

    override async isEnabled(): Promise<boolean> {
        return Settings.auto_redirect_language;
    }

    override async apply(): Promise<void> {
        const url = new URL(earlyHref);
        if (url.searchParams.has("l")) {
            url.searchParams.delete("l");
            window.location.href = url.toString();
        }
    }
}
