import FBackgroundSelection from "./FBackgroundSelection";
import AugmentedSteamApiFacade from "@Content/Facades/AugmentedSteamApiFacade";
import type {TProfileData} from "@Background/Modules/AugmentedSteam/_types";
import Context, {type ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapLegacy, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import dynamicNode from "@Content/Modules/DOM/DynamicNode";
import FThemeSelection from "@Content/Features/Community/ProfileEdit/FThemeSelection";

export const enum CurrentPage {
    Other,
    Background,
    Theme
}

export default class CProfileEdit extends Context {

    readonly root: HTMLElement|null = null;
    readonly steamId: string;
    readonly data : Promise<TProfileData|null>;

    readonly navEvent: ASEventHandler<void>;
    currentPage: CurrentPage = CurrentPage.Other;

    constructor(params: ContextParams) {
        super(params);

        this.root = document.querySelector("#react_root");
        this.steamId = this.user.steamId;
        this.data = AugmentedSteamApiFacade.getProfileData(this.steamId)
            .catch(e => {
                console.error(e);
                return null;
            });

        this.navEvent = new ASEventHandler<void>();
    }

    #setCurrentPage(sideBarNode: HTMLElement): void {
        const backgroundPage = sideBarNode.querySelector('[href$="/edit/background"].active');
        if (backgroundPage && this.currentPage != CurrentPage.Background) {
            this.currentPage = CurrentPage.Background;
            this.navEvent.dispatch();
            return;
        }

        const themePage = sideBarNode.querySelector('[href$="/edit/theme"].active');
        if (themePage && this.currentPage != CurrentPage.Theme) {
            this.currentPage = CurrentPage.Theme;
            this.navEvent.dispatch();
            return;
        }

        if (this.currentPage != CurrentPage.Other) {
            this.currentPage = CurrentPage.Other;
            this.navEvent.dispatch();
        }
    }

    async observe(): Promise<void> {
        if (!this.root) {
            throw new Error("React root not found");
        }

        const root = this.root;
        const sideBarNode = (await dynamicNode({
            selector: () => root.querySelector<HTMLElement>('[href$="/edit/info"]'),
            timeout: 0
        })).parentElement!;

        this.#setCurrentPage(sideBarNode);

        new MutationObserver(() => {
            this.#setCurrentPage(sideBarNode);
        }).observe(sideBarNode, {
            subtree: true,
            attributeFilter: ["class"]
        });
    }
}


/**
* @contentScript
* @match *://steamcommunity.com/(id|profiles)/*\/edit/*
*/
export async function run(): Promise<void> {
    const params = await bootstrapLegacy();
    const context = new CProfileEdit(params);
    context.observe();

    await features(context, [
        ...commonFeatures(),
        FBackgroundSelection,
        FThemeSelection,
    ]);
}
