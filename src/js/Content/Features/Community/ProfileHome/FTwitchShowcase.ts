import self_ from "./FTwitchShowcase.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Settings from "@Options/Data/Settings";
import AugmentedSteamApiFacade from "@Content/Facades/AugmentedSteamApiFacade";
import {MountTargetError} from "@Core/Errors/Errors";
import {mount} from "svelte";

export default class FTwitchShowcase extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.profile_showcase_twitch;
    }

    override async apply(): Promise<string|null> {
        if (this.context.user.isSignedIn && window.location.pathname === this.context.user.profilePath) {
            return null;
        }

        let selector = ".profile_summary a[href*='twitch.tv/']";
        if (!Settings.profile_showcase_twitch_profileonly) {
            selector += ", .customtext_showcase a[href*='twitch.tv/']";
        }
        const search = document.querySelector<HTMLAnchorElement>(selector);
        if (!search) {
            return "No twitch link found";
        }

        const m = search.href.match(/twitch\.tv\/(.+)/);
        if (!m) {
            return "No twitch link found";
        }

        const twitchId = m[1]!.replace(/\//g, "");

        const data = await AugmentedSteamApiFacade.fetchTwitchStream(twitchId);
        if (Array.isArray(data)) {
            return "Failed to fetch stream";
        }

        const target = document.querySelector(".profile_leftcol");
        if (!target) {
            throw new MountTargetError();
        }

        mount(self_, {
            target,
            anchor: target.firstElementChild ?? undefined,
            props: {
                username: data.user_name,
                channelUrl: search.href,
                previewUrl: data.thumbnail_url
                    .replace("{width}", "652")
                    .replace("{height}", "392") + "?" + Math.random(),
                game: data.game,
                viewers: data.view_count
            }
        });
        return null;
    }
}
