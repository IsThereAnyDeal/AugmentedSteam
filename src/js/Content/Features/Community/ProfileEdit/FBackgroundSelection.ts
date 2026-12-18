import self_ from "./FBackgroundSelection.svelte";
import Feature from "@Content/Modules/Context/Feature";
import CProfileEdit, {CurrentPage} from "@Content/Features/Community/ProfileEdit/CProfileEdit";
import {mount, unmount} from "svelte";
import SelectorMap from "@Content/SelectorMap";
import CustomBackground from "@Content/Features/Community/CustomBackground.svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FBackgroundSelection extends Feature<CProfileEdit> {

    #mounted: any = null;

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        this.#callback();
        this.context.navEvent.subscribe(() => this.#callback());
    }

    async #callback(): Promise<void> {
        if (this.context.currentPage !== CurrentPage.Background) {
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

        const bg = new CustomBackground();
        await bg.tryMigrate(this.context.steamId);
        bg.fromSettings();

        this.#mounted = mount(self_, {
            target,
            props: {
                bg
            }
        });
    }
}
