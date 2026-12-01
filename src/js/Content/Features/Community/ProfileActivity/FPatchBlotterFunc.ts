import Feature from "@Content/Modules/Context/Feature";
import type CProfileActivity from "@Content/Features/Community/ProfileActivity/CProfileActivity";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";

export default class FPatchBlotterFunc extends Feature<CProfileActivity> {

    override async isEnabled(): Promise<boolean> {
        // FIXME setting
        return true;
    }

    override async apply(): Promise<string|null> {
        DOMHelper.insertScript("scriptlets/Community/ProfileActivity/patchBlotter.js");
        return null;
    }
}
