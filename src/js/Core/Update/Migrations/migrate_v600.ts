import type {SyncedStorage} from "@Core/Storage/SyncedStorage";
import {SettingsStore} from "@Core/Storage/Settings.svelte";

const enum CustomLinkKey {
    SteamCardExchange,
    ProtonDb,
    CompletionistMe,
    PCGW,
    Twitch,
    YouTube,
    YouTubeGameplay,
    YouTubeReviews
}

function getCustomLinkPreset(key: CustomLinkKey): {name: string, url: string, icon: string} {
    switch(key) {
        case CustomLinkKey.SteamCardExchange:
            return {
                name: "Steam Card Exchange",
                url: "https://www.steamcardexchange.net/index.php?gamepage-appid-[COMMUNITY-APPID]/",
                icon: "extension://img/links/steamcardexchange.png",
            }
        case CustomLinkKey.ProtonDb:
            return {
                name: "ProtonDB",
                url: "https://www.protondb.com/app/[APPID]/",
                icon: "extension://img/links/protondb.png",
            }
        case CustomLinkKey.CompletionistMe:
            return {
                name: "Completionist.me",
                url: "https://completionist.me/steam/app/[APPID]/",
                icon: "extension://img/links/completionistme.png",
            }
        case CustomLinkKey.PCGW:
            return {
                name: "PCGamingWiki",
                url: "https://pcgamingwiki.com/api/appid.php?appid=[APPID]",
                icon: "extension://img/links/pcgw.png",
            }
        case CustomLinkKey.Twitch:
            return {
                name: "Twitch",
                url: "https://www.twitch.tv/directory/game/[NAME]",
                icon: "extension://img/links/twitch.png",
            };
        case CustomLinkKey.YouTube:
            return {
                name: "YouTube",
                url: "https://www.youtube.com/results?search_query=[NAME]",
                icon: "extension://img/links/youtube.png"
            };
        case CustomLinkKey.YouTubeGameplay:
            return {
                name: "YouTube Gameplay",
                url: "https://www.youtube.com/results?search_query=[NAME] \"PC\" Gameplay",
                icon: "extension://img/links/youtube.png"
            };
        case CustomLinkKey.YouTubeReviews:
            return {
                name: "YouTube Reviews",
                url: "https://www.youtube.com/results?search_query=[NAME] \"PC\" Review",
                icon: "extension://img/links/youtube.png"
            };
    }
}

export default async function(storage: SyncedStorage<any>): Promise<void> {
    await storage.remove("profile_pinned_bg");
    await storage.remove("showlanguagewarning");
    await storage.remove("showlanguagewarninglanguage");
    await storage.remove("homepage_tab_selection");

    /*
     * Custom App links
     */

    const customApp = await storage.get("app_custom_link");
    let newCustomApp = [];

    // remove "enabled" field from existing custom links
    for (const link of customApp) {
        newCustomApp.push({
            name: link.name,
            url: link.url.replace("[ID]", "[APPID]"),
            icon: link.icon
        });
    }

    if (await storage.get("showsteamcardexchange")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.SteamCardExchange));
    }
    if (await storage.get("showprotondb")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.ProtonDb));
    }
    if (await storage.get("showcompletionistme")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.CompletionistMe));
    }
    if (await storage.get("showpcgw")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.PCGW));
    }
    if (await storage.get("showtwitch")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.Twitch));
    }
    if (await storage.get("showyoutube")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.YouTube));
    }
    if (await storage.get("showyoutubegameplay")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.YouTubeGameplay));
    }
    if (await storage.get("showyoutubereviews")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkKey.YouTubeReviews));
    }

    await SettingsStore.set("app_custom_link", newCustomApp);

    await storage.remove(
        "showsteamcardexchange",
        "showprotondb",
        "showcompletionistme",
        "showpcgw",
        "showtwitch",
        "showyoutube",
        "showyoutubegameplay",
        "showyoutubereviews"
    );
}