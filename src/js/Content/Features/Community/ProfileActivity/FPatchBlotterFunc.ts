import Feature from "@Content/Modules/Context/Feature";
import type CProfileActivity from "@Content/Features/Community/ProfileActivity/CProfileActivity";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import Settings from "@Core/Storage/Settings.svelte";

export default class FPatchBlotterFunc extends Feature<CProfileActivity> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        DOMHelper.insertScript("scriptlets/Community/ProfileActivity/patchBlotter.js");
    }
}
