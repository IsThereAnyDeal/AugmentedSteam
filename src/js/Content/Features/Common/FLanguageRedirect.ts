import Context from "@Content/Modules/Context/Context";
import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";

export default class FLanguageRedirect extends Feature<Context> {

    override async isEnabled(): Promise<boolean> {
        return Settings.auto_redirect_language;
    }

    override async apply(): Promise<void> {
        const url = new URL(window.location.href);
        if (url.searchParams.has("l")) {
            url.searchParams.delete("l");
            window.location.href = url.toString();
        }
    }
}
