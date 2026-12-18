import AugmentedSteamMenu from "@Content/Modules/Widgets/AugmentedSteam/AugmentedSteamMenu.svelte";
import CacheApiFacade from "@Content/Facades/CacheApiFacade";
import type UserInterface from "@Content/Modules/User/UserInterface";
import DynamicStore from "@Content/Modules/Data/DynamicStore";
import LocalStorage from "@Core/Storage/LocalStorage";
import {mount} from "svelte";
import SelectorMap from "@Content/SelectorMap";

export default class AugmentedSteam {

    readonly #user: UserInterface;

    constructor(
        user: UserInterface
    ) {
        this.#user = user;
    }

    #addMenu(): void {
        const target = document.querySelector(SelectorMap.global.menuTarget);

        if (!target) {
            console.error("Failed to mount menu");
            return;
        }

        mount(AugmentedSteamMenu, {
            target,
            anchor: target.firstElementChild!,
            props: {
                user: this.#user
            }
        });
    }

    async build(): Promise<void> {

        const userId = this.#user.steamId ?? "0";
        const cachedUser = await LocalStorage.get("cachedUser");

        if (cachedUser !== userId) {
            console.log(`Clear cache, old: ${cachedUser}, new: ${userId}`);
            await CacheApiFacade.clearCache();
            await LocalStorage.set("cachedUser", userId);
        }

        this.#addMenu();

        if (this.#user.isSignedIn) {
            // TODO probably doesn't used on React pages?
            DynamicStore.invalidateCacheHandler();
        }
    }
}
