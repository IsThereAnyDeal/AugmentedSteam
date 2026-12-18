import type CFriendsAndGroups from "@Content/Features/Community/FriendsAndGroups/CFriendsAndGroups";
import Feature from "@Content/Modules/Context/Feature";
import {__inviteToGroup} from "@Strings/_strings";
import {L} from "@Core/Localization/Localization";
import HTML from "@Core/Html/Html";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import Settings from "@Core/Storage/Settings.svelte";

export default class FInviteButton extends Feature<CFriendsAndGroups> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (!this.context.myProfile) {
            this.message("Not your profile");
            return;
        }

        this.context.onSubpageNav.subscribe(() => this.#callback(), true);
    }

    async #callback(): Promise<void> {
        if (!document.getElementById("friends_list")) { return; }

        HTML.beforeEnd(".manage_friend_actions_ctn",
            `<span class="manage_action btnv6_lightblue_blue btn_small" id="es_invite_to_group">
                <span>${L(__inviteToGroup)}</span>
            </span>`);

        const params = new URLSearchParams(window.location.search);

        if (params.has("invitegid")) {
            DOMHelper.insertScript("scriptlets/Community/FriendsAndGroups/inviteToGroup.js", {groupId: params.get("invitegid")})
        } else {
            DOMHelper.insertScript("scriptlets/Community/FriendsAndGroups/inviteToGroupListener.js");
        }
    }
}
