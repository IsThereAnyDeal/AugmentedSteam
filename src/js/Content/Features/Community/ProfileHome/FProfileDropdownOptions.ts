import {__addNickname, __postHistory} from "@Strings/_strings";
import {L} from "@Core/Localization/Localization";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Feature from "@Content/Modules/Context/Feature";
import HTML from "@Core/Html/Html";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import {MountTargetError} from "@Core/Errors/Errors";
import Settings from "@Core/Storage/Settings.svelte";

export default class FProfileDropdownOptions extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (this.context.isOwnProfile) {
            return;
        }

        const node = document.querySelector("#profile_action_dropdown .popup_body .profile_actions_follow");
        if (!node) {
            throw new MountTargetError();
        }

        // add nickname option for non-friends
        if (this.context.user.isSignedIn) {
            // Selects the "Add Friend" button (ID selector for unblocked, class selector for blocked users)
            if (document.querySelector("#btn_add_friend, .profile_header_actions > .btn_profile_action_disabled")) {
                HTML.afterEnd(node,
                    `<a class="popup_menu_item" id="es_nickname">
                        <img src="https://community.cloudflare.steamstatic.com/public/images/skin_1/notification_icon_edit_bright.png">&nbsp; ${L(__addNickname)}
                    </a>`);
            }

            DOMHelper.insertScript("scriptlets/Community/ProfileHome/profileDropdown.js");
        }

        // add post history link
        HTML.afterEnd(node,
            `<a class="popup_menu_item" href="${window.location.pathname}/posthistory">
                <img src="https://community.cloudflare.steamstatic.com/public/images/skin_1/icon_btn_comment.png">&nbsp; ${L(__postHistory)}
            </a>`);
    }
}
