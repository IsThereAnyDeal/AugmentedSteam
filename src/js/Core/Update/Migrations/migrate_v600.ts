import type {SyncedStorage} from "@Core/Storage/SyncedStorage";
import {SettingsStore} from "@Core/Storage/Settings.svelte";
import {CustomLinkPreset, getCustomLinkPreset} from "@Core/CustomLinkPresets";
import {ContextMenuPreset, getContextMenuPreset, type TContextMenuItem} from "@Core/ContextMenuPresets";
import ContextMenu from "@Background/Modules/ContextMenu/ContextMenu";

async function migrateAppLinks(storage: SyncedStorage<any>): Promise<void> {
    let customApp = await storage.get("app_custom_link");
    let hasNonDefault: boolean = typeof customApp !== "undefined";

    if (!Array.isArray(customApp)) {
        customApp = [];
    }

    let newCustomApp = [];
    for (const [setting, preset] of [
        ["showsteamcardexchange", CustomLinkPreset.SteamCardExchange],
        ["showprotondb",          CustomLinkPreset.ProtonDb],
        ["showcompletionistme",   CustomLinkPreset.CompletionistMe],
        ["showpcgw",              CustomLinkPreset.PCGW],
        ["showtwitch",            CustomLinkPreset.Twitch],
        ["showyoutube",           CustomLinkPreset.YouTube],
        ["showyoutubegameplay",   CustomLinkPreset.YouTubeGameplay],
        ["showyoutubereviews",    CustomLinkPreset.YouTubeReviews]
    ] as Array<[string, CustomLinkPreset]>) {
        const enabled = await storage.get(setting);
        if (enabled) {
            newCustomApp.push(getCustomLinkPreset(preset));
        }

        if (typeof enabled !== "undefined") {
            hasNonDefault = true;
        }
    }

    // remove "enabled" field from existing custom links
    for (const link of customApp) {
        newCustomApp.push({
            name: link.name,
            url: link.url.replace("[ID]", "[APPID]"),
            icon: link.icon
        });
    }

    if (hasNonDefault) {
        await SettingsStore.set("app_custom_link", newCustomApp.filter(link => link !== null));
    }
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

async function migrateProfileLinks(storage: SyncedStorage<any>): Promise<void> {
    let customProfile = await storage.get("profile_custom_link");
    let hasNonDefault: boolean = typeof customProfile !== "undefined";

    if (!Array.isArray(customProfile)) {
        customProfile = [];
    }

    let newCustomProfile = [];
    for (const [setting, preset] of [
        ["profile_steamrepcn",  CustomLinkPreset.SteamRepCn],
        ["profile_steamgifts",  CustomLinkPreset.SteamGiftsUser],
        ["profile_steamtrades", CustomLinkPreset.SteamTradesUser],
        ["profile_steamdbcalc", CustomLinkPreset.SteamDbCalc],
        ["profile_backpacktf",  CustomLinkPreset.BackpackTFProfile],
    ] as Array<[string, CustomLinkPreset]>) {
        const enabled = await storage.get(setting);
        if (enabled) {
            newCustomProfile.push(getCustomLinkPreset(preset));
        }

        if (typeof enabled !== "undefined") {
            hasNonDefault = true;
        }
    }

    // remove "enabled" field from existing custom links
    for (const link of customProfile) {
        newCustomProfile.push({
            name: link.name,
            url: link.url.replace("[ID]", "[USER_ID]"),
            icon: link.icon
        });
    }

    if (hasNonDefault) {
        await SettingsStore.set("profile_custom_link", newCustomProfile.filter(link => link !== null));
    }

    await storage.remove(
        "profile_steamrepcn",
        "profile_steamgifts",
        "profile_steamtrades",
        "profile_steamdbcalc",
        "profile_backpacktf"
    );
}

async function migrateContextMenu(storage: SyncedStorage<any>): Promise<void> {
    let menu: TContextMenuItem[] = [];
    for (const [setting, preset] of [
        ["context_steam_store", ContextMenuPreset.SteamStore],
        ["context_steam_lucky", ContextMenuPreset.SteamLucky],
        ["context_steam_market", ContextMenuPreset.SteamMarket],
        ["context_itad", ContextMenuPreset.ITAD],
        ["context_steamdb", ContextMenuPreset.SteamDb],
        ["context_steamdb_instant", ContextMenuPreset.SteamDbInstant],
        ["context_protondb", ContextMenuPreset.ProtonDb],
        ["context_steam_keys", ContextMenuPreset.SteamKeys],
    ] as Array<[string, ContextMenuPreset]>) {
        if (await storage.get(setting)) {
            menu.push(Object.assign({id: setting}, getContextMenuPreset(preset)));
        }
    }

    if (menu.length > 0) {
        await SettingsStore.set("context_menu", menu);
    }
    await ContextMenu.build();

    await storage.remove(
        "context_steam_store",
        "context_steam_lucky",
        "context_steam_market",
        "context_itad",
        "context_steamdb",
        "context_steamdb_instant",
        "context_protondb",
        "context_steam_keys",
    );
}

export default async function(storage: SyncedStorage<any>): Promise<void> {
    await storage.remove(
        "profile_pinned_bg",
        "showlanguagewarning",
        "showlanguagewarninglanguage",
        "homepage_tab_selection",
        "customize_apppage",
        "customize_frontpage",
        "show_es_homepagetabs",
        "oneclickremovewl",
        "show_progressbar"
    );

    /*
     * We're switching default user_notes_adapter to idb, for users that were using default settings,
     * store synced_storage explicitly so they don't lose their notes
     */
    const userNotesAdapter = await storage.get("user_notes_adapter");
    if (typeof userNotesAdapter === "undefined") {
        await storage.set("user_notes_adapter", "synced_storage");
    }

    await migrateAppLinks(storage);
    await migrateProfileLinks(storage);
    await migrateContextMenu(storage);
}
