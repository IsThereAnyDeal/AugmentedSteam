import self_ from "./FThemeSelection.svelte";
import Feature from "@Content/Modules/Context/Feature";
import CProfileEdit, {CurrentPage} from "@Content/Features/Community/ProfileEdit/CProfileEdit";
import Settings from "@Options/Data/Settings";
import {mount, unmount} from "svelte";
import SelectorMap from "@Content/SelectorMap";

export default class FThemeSelection extends Feature<CProfileEdit> {

    #mounted: any = null;

    override async isEnabled(): Promise<boolean> {
        return Settings.show_custom_themes;
    }

    override async apply(): Promise<string|null> {
        this.#callback();
        this.context.navEvent.subscribe(() => this.#callback());
        return null;
    }

    async #callback(): Promise<void> {
        if (this.context.currentPage !== CurrentPage.Theme) {
            if (this.#mounted) {
                unmount(this.#mounted);
                this.#mounted = null;
            }
            return;
        }

        if (this.#mounted) {
            return;
        }

        const target = this.context.root?.querySelector(SelectorMap.profile.settings.body);
        if (!target) {
            console.error("Failed to find settings body");
            return;
        }

        this.#mounted = mount(self_, {
            target
        });
    }
}
