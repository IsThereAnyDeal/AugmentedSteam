import Feature from "@Content/Modules/Context/Feature";
import type CMarketHome from "@Content/Features/Community/MarketHome/CMarketHome";
import MarketStats from "@Content/Features/Community/MarketHome/Components/MarketStats.svelte";
import Settings from "@Options/Data/Settings";
import {mount, unmount} from "svelte";
import SelectorMap from "@Content/SelectorMap";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FMarketStats extends Feature<CMarketHome> {

    #stats: MarketStats|null = null;

    override async isEnabled(): Promise<boolean> {
        // FIXME settings
        return true;
    }

    override async apply(): Promise<string|null> {
        if (!this.context.user.isSignedIn) {
            return "Not logged in";
        }

        this.context.onPageUpdate.subscribe(() =>this.#mountStats(), true);
        return null;
    }

    #mountStats() {
        const target = document.querySelector(SelectorMap.market.header);
        if (!target) {
            throw new MountTargetError();
        }

        if (!this.#stats || !this.#stats.isMounted()) {
            if (this.#stats) {
                unmount(this.#stats);
            }

            this.#stats = mount(MarketStats, {
                target: target.parentElement!,
                anchor: target.nextElementSibling!,
                props: {
                    loadOnMount: Settings.showmarkettotal
                }
            });
        }
    }
}
