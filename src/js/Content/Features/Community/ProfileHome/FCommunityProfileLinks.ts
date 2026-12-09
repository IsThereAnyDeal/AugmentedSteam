import self_ from "./FCommunityProfileLinks.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import {mount} from "svelte";
import Settings from "@Core/Storage/Settings.svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FCommunityProfileLinks extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        // TODO refactor entire custom profiles
        return Settings.profile_steamdbcalc
            || Settings.profile_steamgifts
            || Settings.profile_steamtrades
            || Settings.profile_backpacktf
            || Settings.profile_custom_link.some(link => link.enabled)
            || Settings.profile_steamrepcn && (["schinese", "tchinese"].includes(this.context.language?.name ?? ""));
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
                language: this.context.language?.name,
                wrap
            }
        });
    }
}
