import Feature from "@Content/Modules/Context/Feature";
import type CMarketHome from "@Content/Features/Community/MarketHome/CMarketHome";
import MarketStats from "@Content/Features/Community/MarketHome/Components/MarketStats.svelte";
import Settings from "@Options/Data/Settings";
import { mount } from "svelte";
import SelectorMap from "@Content/SelectorMap";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FMarketStats extends Feature<CMarketHome> {

    override async isEnabled(): Promise<boolean> {
        // FIXME settings
        return true;
    }

    override async apply(): Promise<string|null> {
        if (!this.context.user.isSignedIn) {
            return "Not logged in";
        }

        const target = document.querySelector(SelectorMap.market.header);
        if (!target) {
            throw new MountTargetError();
        }

        mount(MarketStats, {
            target: target.parentElement!,
            anchor: target.nextElementSibling!,
            props: {
                loadOnMount: Settings.showmarkettotal
            }
        });

        return null;
    }
}
