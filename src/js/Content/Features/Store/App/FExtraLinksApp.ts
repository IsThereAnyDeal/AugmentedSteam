import Feature from "@Content/Modules/Context/Feature";
import StringUtils from "@Core/Utils/StringUtils";
import AppLinks from "@Content/Features/Store/Common/Components/ExtraLinks/AppLinks.svelte";
import type CApp from "@Content/Features/Store/App/CApp";
import Settings from "@Core/Storage/Settings.svelte";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FExtraLinksApp extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.showitadlinks
            || Settings.showsteamdb
            || (Settings.app_custom_link && Settings.app_custom_link.length > 0)
    }

    // Even if the user disabled extra links, the position of the share/embed links is changed
    override async apply(): Promise<void> {
        const target = document.querySelector("div.rightcol.game_meta_data");
        if (!target) {
            throw new MountTargetError();
        }

        mount(AppLinks, {
            target,
            anchor: target.firstElementChild ?? undefined,
            props: {
                data: {
                    storeid: this.context.storeid,
                    appid: this.context.appid,
                    communityAppid: this.context.communityAppid,
                    appName: StringUtils.clearSpecialSymbols(this.context.appName),
                },
                appPage: true
            }
        });
    }
}
