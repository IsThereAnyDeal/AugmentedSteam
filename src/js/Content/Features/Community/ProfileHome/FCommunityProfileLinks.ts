import self_ from "./FCommunityProfileLinks.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import {mount} from "svelte";
import Settings from "@Core/Storage/Settings.svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FCommunityProfileLinks extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.profile_custom_link
            && Settings.profile_custom_link.length > 0;
    }

    override async apply(): Promise<void> {
        if (this.context.steamId === null) {
            this.message("Unknown SteamID");
            return;
        }

        let wrap: boolean = false;
        let target = document.querySelector(".profile_item_links");
        if (!target) {
            wrap = true;
            target = document.querySelector(".profile_rightcol");
        }
        if (!target) {
            throw new MountTargetError();
        }

        mount(self_, {
            target,
            props: {
                steamId: this.context.steamId,
                clear: true,
                wrap
            }
        });
    }
}
