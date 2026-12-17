import Context from "@Content/Modules/Context/Context";
import {bootstrapLegacy, bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import communityFeatures from "@Content/Features/Community/communityFeatures";
import SelectorMap from "@Content/SelectorMap";

export class CCommunityBase extends Context {}


/**
 * @contentScript
 * @match *://steamcommunity.com/*
 * @exclude *://steamcommunity.com/login[/*]
 * @exclude *://steamcommunity.com/openid[/*]
 * @exclude *://steamcommunity.com/comment[/*]
 * @exclude *://steamcommunity.com/chat[/*]
 * @exclude *://steamcommunity.com/tradeoffer/*
 * @exclude *://steamcommunity.com/id/*
 * @exclude *://steamcommunity.com/profiles/*
 * @exclude *://steamcommunity.com/market[/*]
 * @exclude *://steamcommunity.com/groups/*
 * @exclude *://steamcommunity.com/app/*
 * @exclude *://steamcommunity.com/(sharedfiles|workshop)
 * @exclude *://steamcommunity.com/(sharedfiles|workshop)/browse
 * @exclude *://steamcommunity.com/(sharedfiles|workshop)/filedetails[/*]
 * @exclude *://steamcommunity.com/(sharedfiles|workshop)/editguide[/]?*
 * @exclude *://steamcommunity.com/tradingcards/boostercreator
 * @exclude *://steamcommunity.com//tradingcards/boostercreator
 */
export async function run(): Promise<void> {
    const isReact = document.querySelector(SelectorMap.global.isReact) !== null;
    const params = isReact
        ? await bootstrapReact()
        : await bootstrapLegacy();
    const context = new CCommunityBase(params);

    await features(context, [
            ...commonFeatures(),
            ...communityFeatures()
        ]
    );
}
