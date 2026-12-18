import FCommunityProfileLinks from "./FCommunityProfileLinks";
import FWishlistProfileLink from "./FWishlistProfileLink";
import FCustomBackground from "./FCustomBackground";
import HTMLParser from "@Core/Html/HtmlParser";
import Context, {type ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapLegacy, bootstrapReact, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import communityFeatures from "@Content/Features/Community/communityFeatures";
import FProfileStoreLinks from "@Content/Features/Community/ProfileHome/FProfileStoreLinks";
import FProfileDropdownOptions from "@Content/Features/Community/ProfileHome/FProfileDropdownOptions";
import FInGameStoreLink from "@Content/Features/Community/ProfileHome/FInGameStoreLink";
import FTwitchShowcase from "@Content/Features/Community/ProfileHome/FTwitchShowcase";
import FViewSteamId from "@Content/Features/Community/ProfileHome/FViewSteamId";
import FSteamChatButton from "@Content/Features/Community/ProfileHome/FSteamChatButton";
import FCustomTheme from "@Content/Features/Community/ProfileHome/FCustomTheme";
import {CCommunityBase} from "@Content/Features/Community/Common/CCommunityBase";
import SelectorMap from "@Content/SelectorMap";

export default class CProfileHome extends Context {

    readonly steamId: string|null;
    readonly isPrivateProfile: boolean;
    readonly isOwnProfile: boolean;

    constructor(params: ContextParams) {
        super(params);

        this.isPrivateProfile = document.body.classList.contains("private_profile");
        this.isOwnProfile = this.user.isSignedIn && window.location.pathname === this.user.profilePath;

        this.steamId = this.#getSteamId();
    }

    #getSteamId(): string|null {
        let steamId: string|null;

        // Try to get steamid from the deprecated "report abuse" form (only appears when logged in)
        const node = document.querySelector<HTMLInputElement>("input[name=abuseID]");
        if (node) {
            steamId = node.value;
        } else {
            steamId = HTMLParser.getStringVariable("g_steamID");
        }

        if (!steamId) {
            const profileData = HTMLParser.getObjectVariable("g_rgProfileData");
            steamId = profileData?.steamid ?? null;
        }

        return steamId;
    }
}


/**
 * @contentScript
 * @match *://steamcommunity.com/(id|profiles)/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/home
 * @exclude *://steamcommunity.com/(id|profiles)/*\/myactivity
 * @exclude *://steamcommunity.com/(id|profiles)/*\/friendactivitydetail/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/status/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/games
 * @exclude *://steamcommunity.com/(id|profiles)/*\/followedgames
 * @exclude *://steamcommunity.com/(id|profiles)/*\/edit/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/badges
 * @exclude *://steamcommunity.com/(id|profiles)/*\/gamecards/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/friendsthatplay/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/friends[/*]
 * @exclude *://steamcommunity.com/(id|profiles)/*\/groups[/*]
 * @exclude *://steamcommunity.com/(id|profiles)/*\/following[/*]
 * @exclude *://steamcommunity.com/(id|profiles)/*\/inventory
 * @exclude *://steamcommunity.com/(id|profiles)/*\/stats/*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/myworkshopfiles[/]?*browsefilter=mysubscriptions*
 * @exclude *://steamcommunity.com/(id|profiles)/*\/recommended
 * @exclude *://steamcommunity.com/(id|profiles)/*\/reviews
 */
export async function run(): Promise<void> {
    const isReact = document.querySelector(SelectorMap.global.isReact) !== null;
    const params = isReact
        ? await bootstrapReact()
        : await bootstrapLegacy();

    // This regex can't be translated to a match pattern / glob combination in the manifest
    const isProfileHome = /^\/(?:id|profiles)\/[^/]+\/?$/.test(window.location.pathname);

    const context = isProfileHome
        ? new CProfileHome(params)
        : new CCommunityBase(params)

    // Don't apply features if there's an error message (e.g. non-existent profile)
    const hasError = document.getElementById("message") !== null;

    await features(context, [
        ...commonFeatures(),
        ...communityFeatures(),
        ...(isProfileHome && !hasError ? [
            FCommunityProfileLinks,
            FWishlistProfileLink,
            FCustomBackground,
            FProfileStoreLinks,
            FProfileDropdownOptions,
            FInGameStoreLink,
            FCustomTheme,
            FTwitchShowcase,
            FSteamChatButton,
            FViewSteamId,
        ] : [])
    ]);
}
