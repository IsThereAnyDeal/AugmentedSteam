import self_ from "./FSteamChatButton.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";
import Settings from "@Core/Storage/Settings.svelte";

export default class FSteamChatButton extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (!this.context.user.isSignedIn) {
            this.message("Not logged in");
            return;
        }

        if (this.context.isOwnProfile) {
            return;
        }

        const anchor = document.querySelector<HTMLAnchorElement>("div.profile_header_actions > a[href*=OpenFriendChat]");
        if (!anchor) {
            throw new MountTargetError();
        }

        const m = anchor.href.match(/OpenFriendChat\(\s*'(\d+)'\s*,\s*(\d+)/);
        if (!m || !m[1] || !m[2]) {
            throw new Error("Steamids not found from anchor href");
        }

        mount(self_, {
            target: anchor.parentElement!,
            anchor: anchor.nextElementSibling ?? undefined,
            props: {
                sendButton: anchor,
                steamid: m[1],
                accountid: Number(m[2]),
            }
        });
    }
}
