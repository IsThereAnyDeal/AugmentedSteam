import self_ from "./FBrowserChatButton.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FBrowserChatButton extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        // FIXME setting
        return true;
    }

    override async apply(): Promise<string|null> {
        if (!this.context.user.isSignedIn) {
            return "Not logged in";
        }

        if (this.context.isOwnProfile) {
            return null;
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

        return null;
    }
}
