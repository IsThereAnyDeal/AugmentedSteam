import Feature from "@Content/Modules/Context/Feature";
import type CProfileActivity from "@Content/Features/Community/ProfileActivity/CProfileActivity";
import Settings from "@Core/Storage/Settings.svelte";

export default class FReplaceCommunityHubLinks extends Feature<CProfileActivity> {

    override async isEnabled(): Promise<boolean> {
        return Settings.replacecommunityhublinks;
    }

    override async apply(): Promise<void>{
        this.#callback();
        this.context.onContent.subscribe(e => this.#callback(e.data));
    }

    #callback(parent: HTMLElement|Document = document) {

        const excluded = [
            ".bb_link", // User-provided links, i.e. links in announcements/comments
            "[href*='/announcements/detail/']", // Announcement header links
            "[href*='/eventcomments/']", // View all comments button
        ].join(",");

        const nodes = parent.querySelectorAll<HTMLAnchorElement>(`.blotter_block a[href]:not(${excluded})`);

        for (const node of nodes) {
            node.href = node.href.replace(/steamcommunity\.com\/(?:app|games)/, "store.steampowered.com/app");
        }
    }
}
