import Feature from "@Content/Modules/Context/Feature";
import type CMarket from "@Content/Features/Community/Market/CMarket";
import MarketStats from "@Content/Features/Community/Market/Components/MarketStats.svelte";
import Settings from "@Core/Storage/Settings.svelte";
import {mount, unmount} from "svelte";
import SelectorMap from "@Content/SelectorMap";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FMarketStats extends Feature<CMarket> {

    #stats: MarketStats|null = null;

    override async isEnabled(): Promise<boolean> {
        // FIXME settings
        return true;
    }

    override async apply(): Promise<void> {
        if (!this.context.user.isSignedIn) {
            this.message("Not logged in");
            return;
        }

        this.context.onPageUpdate.subscribe(() =>this.#mountStats(), true);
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
            }) as MarketStats;
        }
    }
}
