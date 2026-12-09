import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";
import type Context from "@Content/Modules/Context/Context";

/**
 * Prepends bundle or package name to the document <title> if it doesn't already start with it.
 * Should work on both /bundle/ and /sub/ pages, since those seem to be the same
 */
export default class FBundleSubTitle extends Feature<Context> {

    override async isEnabled(): Promise<boolean> {
        return Settings.tabtitle_appname_first;
    }

    override async apply(): Promise<void> {
        const pageHeader = document.querySelector("h2.pageheader");
        if (!pageHeader) {
            this.message("Didn't find title");
            return;
        }

        const title = pageHeader.textContent.trim();

        if (!document.title.startsWith(title)) {
            document.title = title + " - " + document.title;
        }
    }
}
