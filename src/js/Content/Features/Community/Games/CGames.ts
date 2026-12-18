import Context, {type ContextParams} from "@Content/Modules/Context/Context";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import SteamFacade from "@Content/Facades/SteamFacade";
import type {TReactQueryData} from "@Content/Features/_types";
import {bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import FGamesStats from "@Content/Features/Community/Games/FGamesStats";
import FFollowedGamesInfo from "@Content/Features/Community/Games/FFollowedGamesInfo";

export interface TGame {
    playtime_forever: number
}

export default class CGames extends Context {

    public readonly games: TGame[];

    onPageUpdate: ASEventHandler<void> = new ASEventHandler<void>();
    #updateScheduled: boolean = false;

    constructor(params: ContextParams, queryData: TReactQueryData) {
        super(params);

        const observer = new MutationObserver(() => this.#scheduleUpdate());
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        let games: TGame[] = [];
        for (const query of queryData.queries) {
            if (query.queryKey[0] === "OwnedGames") {
                games = query.state.data;
            }
        }
        this.games = games;
    }

    get isFollowedTab(): boolean {
        return new URLSearchParams(window.location.search).get("tab") === "followed"
            || /\/followedgames\/?$/.test(window.location.pathname);
    }

    // Coalesce bursts of React mutations into one dispatch per frame
    #scheduleUpdate(): void {
        if (this.#updateScheduled) { return; }
        this.#updateScheduled = true;
        requestAnimationFrame(() => {
            this.#updateScheduled = false;
            this.onPageUpdate.dispatch();
        });
    }
}


/**
 * @contentScript
 * @match *://steamcommunity.com/(id|profiles)/*\/games
 * @match *://steamcommunity.com/(id|profiles)/*\/followedgames
 */
export async function run(): Promise<void> {
    const params = await bootstrapReact();

    const queryData: TReactQueryData = JSON.parse(await SteamFacade.global("SSR.renderContext.queryData"));
    const context = new CGames(params, queryData);

    await features(context, [
        ...commonFeatures(),
        FGamesStats,
        FFollowedGamesInfo
    ]);
}
