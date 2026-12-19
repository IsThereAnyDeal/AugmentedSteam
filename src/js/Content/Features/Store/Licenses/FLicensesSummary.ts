import self_ from "./FLicensesSummary.svelte";
import type CLicenses from "@Content/Features/Store/Licenses/CLicenses";
import Feature from "@Content/Modules/Context/Feature";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";
import Settings from "@Core/Storage/Settings.svelte";

export default class FLicensesSummary extends Feature<CLicenses> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_store;
    }

    override async apply(): Promise<void> {
        let target = document.querySelector(".youraccount_page");
        if (!target) {
            throw new MountTargetError()
        }

        mount(self_, {
            target,
            anchor: target.firstElementChild ?? undefined,
            props: {steamId: this.context.user.steamId},
        });
    }
}
