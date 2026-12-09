import self_ from "./FCommunityAppPageWishlist.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CApp from "@Content/Features/Community/App/App/CApp";
import DynamicStore from "@Content/Modules/Data/DynamicStore";
import Settings from "@Core/Storage/Settings.svelte";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FCommunityAppPageWishlist extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.wlbuttoncommunityapp;
    }

    override async apply(): Promise<void> {
        if (!this.context.user.isSignedIn) {
            this.message("Must be logged in");
            return;
        }

        const appid = this.context.appid;
        if (!appid) {
            this.message("No appid found");
            return;
        }

        const {owned, wishlisted} = await DynamicStore.getAppStatus(`app/${appid}`);
        if (owned) {
            this.message("Already owned");
            return;
        }

        const target = document.querySelector(".apphub_OtherSiteInfo");
        if (!target) {
            throw new MountTargetError();
        }

        mount(self_, {
            target,
            props: {appid, wishlisted}
        });
    }
}
