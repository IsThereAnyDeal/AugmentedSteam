import Feature from "@Content/Modules/Context/Feature";
import {mount} from "svelte";
import EarlyAccessFlag from "@Content/Features/Store/Storefront/Components/EarlyAccessFlag.svelte";
import AugmentedSteamApiFacade from "@Content/Facades/AugmentedSteamApiFacade";
import Settings from "@Options/Data/Settings";
import type CProfileActivity from "@Content/Features/Community/ProfileActivity/CProfileActivity";
import type {ASEvent} from "@Content/Modules/Events/ASEventHandler";
import AppId from "@Core/GameId/AppId";

export default class FEarlyAccessProfile extends Feature<CProfileActivity> {

    override async isEnabled(): Promise<boolean> {
        return Settings.show_early_access;
    }

    override async apply(): Promise<string|null> {
        this.context.onContent.subscribe((e: ASEvent<HTMLElement>) => this.#callback(e.data))
        return null;
    }

    /**
     * Returns set of appid numbers as string, not as number to reduce unnecessary conversions
     */
    async #fetchEarlyAccess(nodes: NodeListOf<HTMLAnchorElement>): Promise<Set<number>> {
        const appids: Set<number> = new Set();
        for (const node of nodes) {
            const appid = AppId.fromUrl(node.href);
            if (appid) {
                appids.add(appid);
            }
        }
        if (appids.size === 0) {
            return new Set();
        }

        const result = new Set<number>();
        const response = await AugmentedSteamApiFacade.isEarlyAccess([...appids]);
        for (let [appid, isEa] of Object.entries(response)) {
            if (isEa) {
                result.add(Number(appid));
            }
        }
        return result;
    }

    async #callback(parent: Document|HTMLElement = document): Promise<void> {
        const nodes = parent.querySelectorAll<HTMLAnchorElement>(".blotter_block a[href*=\"/app/\"]:has(img)");

        const ea = await this.#fetchEarlyAccess(nodes)
        if (ea.size === 0) {
            return;
        }

        for (const node of nodes) {
            if (node.dataset.asEa) { continue; }
            node.dataset.asEa = "1";
            const appid = AppId.fromUrl(node.href);
            if (appid && ea.has(appid)) {
                node.style.position = "relative";
                mount(EarlyAccessFlag, {target: node});
            }
        }
    }
}
