import type {TCustomLink} from "@Core/Storage/Settings.svelte";

export const enum CustomLinkPreset {
    // store
    SteamCardExchange,
    ProtonDb,
    CompletionistMe,
    PCGW,
    Twitch,
    YouTube,
    YouTubeGameplay,
    YouTubeReviews,
    BarterVg,
    Google,
    // community
    SteamRepCn,
    SteamDbCalc,
    SteamGiftsUser,
    SteamTradesUser,
    BackpackTFProfile
}

export function getCustomLinkPreset(key: CustomLinkPreset): TCustomLink|null {
    switch(key) {
        case CustomLinkPreset.SteamCardExchange:
            return {
                name: "Steam Card Exchange",
                url: "https://www.steamcardexchange.net/index.php?gamepage-appid-[COMMUNITY-APPID]/",
                icon: "extension://img/links/steamcardexchange.png",
            }
        case CustomLinkPreset.ProtonDb:
            return {
                name: "ProtonDB",
                url: "https://www.protondb.com/app/[APPID]/",
                icon: "extension://img/links/protondb.png",
            }
        case CustomLinkPreset.CompletionistMe:
            return {
                name: "Completionist.me",
                url: "https://completionist.me/steam/app/[APPID]/",
                icon: "extension://img/links/completionistme.png",
            }
        case CustomLinkPreset.PCGW:
            return {
                name: "PCGamingWiki",
                url: "https://pcgamingwiki.com/api/appid.php?appid=[APPID]",
                icon: "extension://img/links/pcgw.png",
            }
        case CustomLinkPreset.Twitch:
            return {
                name: "Twitch",
                url: "https://www.twitch.tv/directory/category/[slug-]",
                icon: "extension://img/links/twitch.png",
            };
        case CustomLinkPreset.YouTube:
            return {
                name: "YouTube",
                url: "https://www.youtube.com/results?search_query=[NAME]",
                icon: "extension://img/links/youtube.png"
            };
        case CustomLinkPreset.YouTubeGameplay:
            return {
                name: "YouTube Gameplay",
                url: "https://www.youtube.com/results?search_query=[NAME] \"PC\" Gameplay",
                icon: "extension://img/links/youtube.png"
            };
        case CustomLinkPreset.YouTubeReviews:
            return {
                name: "YouTube Reviews",
                url: "https://www.youtube.com/results?search_query=[NAME] \"PC\" Review",
                icon: "extension://img/links/youtube.png"
            };
        case CustomLinkPreset.BarterVg:
            return {
                name: "Barter.vg",
                url: "https://barter.vg/steam/[ID]/",
                icon: "extension://img/links/bartervg.png"
            };
        case CustomLinkPreset.Google:
            return {
                name: "Google",
                url: "https://www.google.com/search?q=[ID]+[NAME]",
                icon: "https://www.google.com/images/branding/product/ico/googleg_lodp.ico"
            };

        // community

        case CustomLinkPreset.SteamRepCn:
            return {
                name: "查看信誉记录", // schinese; tchinese: 確認信譽記錄
                url: "https://steamrepcn.com/profiles/[USER_ID]",
                icon: "extension://img/links/srcn.png"
            }
        case CustomLinkPreset.SteamDbCalc:
            return {
                name: "SteamDB",
                url: "https://steamdb.info/calculator/?player=[USER_ID]",
                icon: "extension://img/ico/steamdb.png"
            }
        case CustomLinkPreset.SteamGiftsUser:
            return {
                name: "SteamGifts",
                url: "https://www.steamgifts.com/go/user/[USER_ID]",
                icon: "extension://img/links/steamgifts.png"
            }
        case CustomLinkPreset.SteamTradesUser:
            return {
                name: "SteamTrades",
                url: "https://www.steamtrades.com/user/[USER_ID]",
                icon: "extension://img/links/steamtrades.png"
            }
        case CustomLinkPreset.BackpackTFProfile:
            return {
                name: "Backpack.tf",
                url: "https://backpack.tf/profiles/[USER_ID]",
                icon: "extension://img/links/backpacktf.png"
            }
    }
}