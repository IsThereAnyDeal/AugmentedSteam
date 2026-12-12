import self_ from "./FFamilySharingNotice.svelte";
import type CApp from "@Content/Features/Store/App/CApp";
import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FFamilySharingNotice extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.exfgls;
    }

    override async apply(): Promise<void> {
        const comingSoonNode = document.querySelector(".game_area_comingsoon");
        if (comingSoonNode) { // TODO temporary fix, return reason from server
            return;
        }

        // Steam's own feature list is always current, while our data can be cached for a few hours,
        // e.g. for games released within the last few hours (#2417)
        if (document.querySelector("a[href*='category2=62']")) { // "Family Sharing" feature
            this.message("Family Sharing is listed on the store page");
            return;
        }

        const familySharing = (await this.context.data)?.family_sharing;
        if (familySharing) {
            return;
        }

        const anchor = document.querySelector("#game_area_purchase");
        if (!anchor) {
            throw new MountTargetError();
        }

        mount(self_, {
            target: anchor.parentElement!,
            anchor,
        });
    }
}
