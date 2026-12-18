import self_ from "./FFriendsInviteButton.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CGroupHome from "@Content/Features/Community/GroupHome/CGroupHome";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";
import Settings from "@Core/Storage/Settings.svelte";

export default class FFriendsInviteButton extends Feature<CGroupHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (!this.context.user.isSignedIn
            || this.context.groupId=== null
            || document.querySelector(".grouppage_join_area") !== null
        ) {
            return;
        }

        const node = document.querySelector("#join_group_form");
        if (!node) {
            throw new MountTargetError();
        }

        mount(self_, {
            target: node.parentElement!,
            props: {
                groupId: this.context.groupId
            }
        });
    }
}
