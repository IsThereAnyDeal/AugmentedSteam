import type {SyncedStorage} from "@Core/Storage/SyncedStorage";
import {SettingsStore} from "@Core/Storage/Settings.svelte";
import {CustomLinkPreset, getCustomLinkPreset} from "@Core/CustomLinkPresets";
import {ContextMenuPreset, getContextMenuPreset, type TContextMenuItem} from "@Core/ContextMenuPresets";
import ContextMenu from "@Background/Modules/ContextMenu/ContextMenu";

export default async function(storage: SyncedStorage<any>): Promise<void> {
    await storage.remove("profile_pinned_bg");
    await storage.remove("showlanguagewarning");
    await storage.remove("showlanguagewarninglanguage");
    await storage.remove("homepage_tab_selection");

    /*
     * Custom App links
     */
    let customApp = await storage.get("app_custom_link");
    if (!Array.isArray(customApp)) {
        customApp = [];
    }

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
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.SteamCardExchange));
    }
    if (await storage.get("showprotondb")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.ProtonDb));
    }
    if (await storage.get("showcompletionistme")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.CompletionistMe));
    }
    if (await storage.get("showpcgw")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.PCGW));
    }
    if (await storage.get("showtwitch")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.Twitch));
    }
    if (await storage.get("showyoutube")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.YouTube));
    }
    if (await storage.get("showyoutubegameplay")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.YouTubeGameplay));
    }
    if (await storage.get("showyoutubereviews")) {
        newCustomApp.push(getCustomLinkPreset(CustomLinkPreset.YouTubeReviews));
    }
    await SettingsStore.set("app_custom_link", newCustomApp.filter(link => link !== null));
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


    /*
     * Custom Profile links
     */
    let customProfile = await storage.get("profile_custom_link");
    if (!Array.isArray(customProfile)) {
        customProfile = [];
    }

    let newCustomProfile = [];

    // remove "enabled" field from existing custom links
    for (const link of customProfile) {
        newCustomProfile.push({
            name: link.name,
            url: link.url.replace("[ID]", "[USER_ID]"),
            icon: link.icon
        });
    }

    if (await storage.get("profile_steamrepcn")) {
        newCustomProfile.push(getCustomLinkPreset(CustomLinkPreset.SteamRepCn));
    }
    if (await storage.get("profile_steamgifts")) {
        newCustomProfile.push(getCustomLinkPreset(CustomLinkPreset.SteamGiftsUser));
    }
    if (await storage.get("profile_steamtrades")) {
        newCustomProfile.push(getCustomLinkPreset(CustomLinkPreset.SteamTradesUser));
    }
    if (await storage.get("profile_steamdbcalc")) {
        newCustomProfile.push(getCustomLinkPreset(CustomLinkPreset.SteamDbCalc));
    }
    if (await storage.get("profile_backpacktf")) {
        newCustomProfile.push(getCustomLinkPreset(CustomLinkPreset.BackpackTFProfile));
    }
    await SettingsStore.set("profile_custom_link", newCustomProfile.filter(link => link !== null));
    await storage.remove(
        "profile_steamrepcn",
        "profile_steamgifts",
        "profile_steamtrades",
        "profile_steamdbcalc",
        "profile_backpacktf"
    );

    /*
     * We're switching default user_notes_adapter to idb, for users that were using default settings,
     * store synced_storage explicitly so they don't lose their notes
     */
    const userNotesAdapter = await storage.get("user_notes_adapter");
    if (typeof userNotesAdapter === "undefined") {
        await storage.set("user_notes_adapter", "synced_storage");
    }

    /*
     * Migrate context menu
     */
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
