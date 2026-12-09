import self_ from "./FCommunityAppPageLinks.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CApp from "@Content/Features/Community/App/App/CApp";
import {mount} from "svelte";
import Settings from "@Core/Storage/Settings.svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FCommunityAppPageLinks extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.showitadlinks || Settings.showsteamdb;
    }

    override async apply(): Promise<void> {
        if (this.context.appid === null) {
            this.message("Appid not found");
            return;
        }

        const node = document.querySelector(".apphub_OtherSiteInfo");
        if (!node) {
            throw new MountTargetError();
        }

        mount(self_, {
            target: node,
            props: {
                appid: this.context.appid!
            },
        });
    }
}
