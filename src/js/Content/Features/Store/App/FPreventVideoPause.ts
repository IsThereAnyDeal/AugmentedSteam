import Feature from "@Content/Modules/Context/Feature";
import type CApp from "@Content/Features/Store/App/CApp";
import Settings from "@Core/Storage/Settings.svelte";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";

/**
 * Prevent videos pausing when switching tabs or tab losing focus in general
 */
export default class FPreventVideoPause extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.prevent_video_pause;
    }

    override async apply(): Promise<void> {
        DOMHelper.insertScript("scriptlets/Store/App/preventVideoPauseScriptlet.js");
    }
}
