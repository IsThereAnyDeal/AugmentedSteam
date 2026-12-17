
export interface TContextMenuPreset {
    name: string,
    url: string
}

export interface TContextMenuItem {
    id: string,
    name: string,
    url: string
}

export const enum ContextMenuPreset {
    SteamStore,
    SteamLucky,
    SteamMarket,
    ITAD,
    SteamDb,
    SteamDbInstant,
    ProtonDb,
    SteamKeys
}

export function getContextMenuPreset(key: ContextMenuPreset): TContextMenuPreset|null {
    switch(key) {
        case ContextMenuPreset.SteamStore:
            return {
                name: "Search Steam Store for '%s'",
                url: "https://store.steampowered.com/search/?term=%s",
            }
        case ContextMenuPreset.SteamLucky:
            return {
                name: "Search Steam for '%s' (I feel lucky)",
                url: "https://store.steampowered.com/search/?term=%s&ifeellucky",
            }
        case ContextMenuPreset.SteamMarket:
            return {
                name: "Search Steam Market for '%s'",
                url: "https://steamcommunity.com/market/search?q=%s",
            }
        case ContextMenuPreset.ITAD:
            return {
                name: "Search IsThereAnyDeal for '%s'",
                url: "https://isthereanydeal.com/search/?q=%s",
            }
        case ContextMenuPreset.SteamDb:
            return {
                name: "Search SteamDB for '%s'",
                url: "https://steamdb.info/search/?q=%s",
            };
        case ContextMenuPreset.SteamDbInstant:
            return {
                name: "Instant Search SteamDB for '%s'",
                url: "https://steamdb.info/instantsearch/?query=%s",
            };
        case ContextMenuPreset.ProtonDb:
            return {
                name: "Search ProtonDB for '%s'",
                url: "https://www.protondb.com/search?q=%s",
            };
        case ContextMenuPreset.SteamKeys:
            return {
                name: "Activate Steam product keys within selection",
                url: "https://store.steampowered.com/account/registerkey?key=%keys",
            };
    }
}