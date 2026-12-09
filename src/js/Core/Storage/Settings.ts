import Info from "@Core/Info";
import type {SchemaKeys, SchemaValue, StorageInterface} from "@Core/Storage/Storage";
import {SyncedStorage} from "@Core/Storage/SyncedStorage";

type TColor = string;
type TShopId = number;
export type TCustomLink = {
    enabled: boolean,
    name: string,
    url: string,
    icon: string
};

export interface SettingsSchema {
    language: string,

    version: string,
    version_show: boolean,

    highlight_owned_color: TColor,
    highlight_wishlist_color: TColor,
    highlight_followed_color: TColor,
    highlight_notinterested_color: TColor,
    highlight_ignored_owned_color: TColor,
    highlight_collection_color: TColor,
    highlight_waitlist_color: TColor,

    tag_owned_color: TColor,
    tag_wishlist_color: TColor,
    tag_followed_color: TColor,
    tag_notinterested_color: TColor,
    tag_ignored_owned_color: TColor,
    tag_collection_color: TColor,
    tag_waitlist_color: TColor,

    highlight_owned: boolean,
    highlight_wishlist: boolean,
    highlight_followed: boolean,
    highlight_notinterested: boolean,
    highlight_ignored_owned: boolean,
    highlight_excludef2p: boolean,
    highlight_collection: boolean,
    highlight_waitlist: boolean,

    tag_owned: boolean,
    tag_wishlist: boolean,
    tag_followed: boolean,
    tag_notinterested: boolean,
    tag_ignored_owned: boolean,
    tag_collection: boolean,
    tag_waitlist: boolean,
    tag_short: boolean,

    showlowestprice: boolean,
    showlowestprice_onwishlist: boolean,
    showlowestpricecoupon: boolean,
    showallstores: boolean,
    excluded_stores: TShopId[],
    override_price: "auto" | string,
    showregionalprice: "mouse" | "always" | "off",
    regional_countries: string[],
    restore_price_cut: boolean,

    show_es_homepagetabs: boolean,
    showmarkettotal: boolean,
    showmcus: boolean,
    showoc: boolean,
    showhltb: boolean,
    showyoutube: boolean,
    showtwitch: boolean,
    showpcgw: boolean,
    showcompletionistme: boolean,
    showprotondb: boolean,
    showviewinlibrary: boolean,
    showsteamcardexchange: boolean,
    showitadlinks: boolean,
    showsteamdb: boolean,
    showyoutubegameplay: boolean,
    showyoutubereviews: boolean,
    showwsgf: boolean,
    exfgls: boolean,
    app_custom_link: Array<TCustomLink>,

    customize_apppage: Record<string, boolean>,
    customize_frontpage: Record<string, boolean>,

    show_package_info: boolean,
    show_players_info: boolean,
    show_steampeek: boolean,
    show_early_access: boolean,
    show_alternative_linux_icon: boolean,
    show_itad_button: boolean,
    skip_got_steam: boolean,

    installsteam: "show" | "hide" | "replace",
    openinnewtab: boolean,
    keepssachecked: boolean,
    showemptywishlist: boolean,
    user_notes_app: boolean,
    user_notes_wishlist: boolean,
    user_notes_simple: boolean,
    showwishliststats: boolean,
    oneclickremovewl: boolean,
    user_notes_adapter: "synced_storage" | "idb",
    showlanguagewarning: boolean,
    showlanguagewarninglanguage: string,
    homepage_tab_selection:
        "remember"
        | "tab_newreleases_content_trigger"
        | "tab_topsellers_content_trigger"
        | "tab_upcoming_content_trigger"
        | "tab_specials_content_trigger"
        | "tab_trendingfree_content_trigger",
    send_age_info: boolean,
    removebroadcasts: boolean,
    prevent_video_pause: boolean,
    tabtitle_appname_first: boolean,
    horizontalscrolling: boolean,
    showsupportinfo: boolean,
    showdrm: boolean,
    regional_hideworld: boolean,
    showinvnav: boolean,
    quickinv: boolean,
    quickinv_diff: number,
    community_default_tab:
        ""
        | "discussions"
        | "screenshots"
        | "images"
        | "broadcasts"
        | "videos"
        | "workshop"
        | "allnews"
        | "guides"
        | "reviews",
    showallstats: boolean,
    replacecommunityhublinks: boolean,
    hideannouncementcomments: boolean | null,
    showachinstore: boolean,
    showlowestmarketprice: boolean,
    hidespamcomments: boolean,
    spamcommentregex: string,
    wlbuttoncommunityapp: boolean,
    removeguideslanguagefilter: boolean,
    confirmdeletecomment: boolean,
    disablelinkfilter: boolean,
    show1clickgoo: boolean,
    show_profile_link_images: "gray" | "color" | "none",
    show_custom_themes: boolean,
    friends_append_nickname: boolean,
    profile_steamrepcn: boolean,
    profile_steamgifts: boolean,
    profile_steamtrades: boolean,
    profile_steamdbcalc: boolean,
    profile_backpacktf: boolean,
    profile_steamid: boolean,
    profile_custom_link: Array<TCustomLink>,
    group_steamgifts: boolean,
    steamcardexchange: boolean,
    purchase_dates: boolean,
    show_badge_progress: boolean,
    show_wishlist_link: boolean,
    show_wishlist_count: boolean,
    show_progressbar: boolean, // FIXME removed
    show_backtotop: boolean,

    profile_showcase_twitch: boolean,
    profile_showcase_own_twitch: boolean,
    profile_showcase_twitch_profileonly: boolean,
    profile_bg: string,
    profile_bg_fetched: boolean, // only for backwards compatibility, remove later
    profile_theme: {
        gradRight?: string
        gradLeft?: string,
        gradBg?: string,
        gradBgRight?: string,
        gradBgLeft?: string,
        colorShowcase?: string,
        gradShowcaseLeft?: string,
        btnBg?: string,
        btnBgHover?: string,
        btnOutline?: string
    } | null,

    itad_disconnect_popup: boolean,
    itad_sync_library: boolean,
    itad_sync_wishlist: boolean,
    itad_sync_ignored: boolean,
    add_to_waitlist: boolean,
    collection_banner_notowned: boolean,
    itad_sync_notes: boolean,

    ai_enabled: boolean,
    show_vaporlens_summary: boolean,

    context_steam_store: boolean,
    context_steam_lucky: boolean,
    context_steam_market: boolean,
    context_itad: boolean,
    context_steamdb: boolean,
    context_steamdb_instant: boolean,
    context_protondb: boolean,
    context_steam_keys: boolean,
}

export const DefaultSettings: Readonly<SettingsSchema> = {
    language: "english",

    version: Info.version,
    version_show: true,

    // prev used, gift: "#800040", guestpass: "#513c73",
    highlight_owned_color: "#00ce67",
    highlight_wishlist_color: "#0491bf",
    highlight_followed_color: "#d64550",
    highlight_notinterested_color: "#4f4f4f",
    highlight_ignored_owned_color: "#4f4f4f",
    highlight_collection_color: "#856d0e",
    highlight_waitlist_color: "#4c7521",

    // prev used, gift: "#b10059", guestpass: "#65449a",
    tag_owned_color: "#00b75b",
    tag_wishlist_color: "#0383b4",
    tag_followed_color: "#d64550",
    tag_notinterested_color: "#4f4f4f",
    tag_ignored_owned_color: "#4f4f4f",
    tag_collection_color: "#856d0e",
    tag_waitlist_color: "#4c7521",

    highlight_owned: true,
    highlight_wishlist: true,
    highlight_followed: true,
    highlight_notinterested: false,
    highlight_ignored_owned: false,
    highlight_excludef2p: false,
    highlight_collection: true,
    highlight_waitlist: true,

    tag_owned: false,
    tag_wishlist: false,
    tag_followed: false,
    tag_notinterested: true,
    tag_ignored_owned: true,
    tag_collection: false,
    tag_waitlist: false,
    tag_short: false,

    showlowestprice: true,
    showlowestprice_onwishlist: true,
    showlowestpricecoupon: true,
    showallstores: true,
    excluded_stores: [],
    override_price: "auto",
    showregionalprice: "mouse",
    regional_countries: ["us", "gb", "fr", "br", "au", "jp"],
    restore_price_cut: false,

    show_es_homepagetabs: true,
    showmarkettotal: false,
    showmcus: true,
    showoc: true,
    showhltb: true,
    showyoutube: true,
    showtwitch: true,
    showpcgw: true,
    showcompletionistme: false,
    showprotondb: false,
    showviewinlibrary: false,
    showsteamcardexchange: false,
    showitadlinks: true,
    showsteamdb: true,
    showyoutubegameplay: true,
    showyoutubereviews: true,
    showwsgf: true,
    exfgls: true,
    app_custom_link: [
        {
            enabled: true,
            name: "Google",
            url: "https://www.google.com/search?q=[ID]+[NAME]",
            icon: "https://www.google.com/images/branding/product/ico/googleg_lodp.ico"
        },
    ],

    customize_apppage: {},
    customize_frontpage: {},

    show_package_info: false,
    show_players_info: true,
    show_steampeek: true,
    show_early_access: true,
    show_alternative_linux_icon: false,
    show_itad_button: false,
    skip_got_steam: false,

    installsteam: "show",
    openinnewtab: false,
    keepssachecked: false,
    showemptywishlist: true,
    user_notes_app: true,
    user_notes_wishlist: true,
    user_notes_simple: true,
    showwishliststats: true,
    oneclickremovewl: false,
    user_notes_adapter: "synced_storage",
    showlanguagewarning: true,
    showlanguagewarninglanguage: "english",
    homepage_tab_selection: "remember",
    send_age_info: true,
    removebroadcasts: false,
    prevent_video_pause: false,
    tabtitle_appname_first: false,
    horizontalscrolling: true,
    showsupportinfo: true,
    showdrm: true,
    regional_hideworld: false,
    showinvnav: true,
    quickinv: true,
    quickinv_diff: -0.01,
    community_default_tab: "",
    showallstats: true,
    replacecommunityhublinks: false,
    hideannouncementcomments: null,
    showachinstore: true,
    showlowestmarketprice: true,
    hidespamcomments: false,
    spamcommentregex: "[\\u2500-\\u25FF]",
    wlbuttoncommunityapp: true,
    removeguideslanguagefilter: false,
    confirmdeletecomment: true,
    disablelinkfilter: false,
    show1clickgoo: true,
    show_profile_link_images: "gray",
    show_custom_themes: true,
    friends_append_nickname: false,
    profile_steamrepcn: true,
    profile_steamgifts: true,
    profile_steamtrades: true,
    profile_steamdbcalc: true,
    profile_backpacktf: true,
    profile_steamid: true,
    profile_custom_link: [
        {
            enabled: true,
            name: "Google",
            url: "https://www.google.com/search?q=[ID]",
            icon: "https://www.google.com/images/branding/product/ico/googleg_lodp.ico"
        },
    ],
    group_steamgifts: true,
    steamcardexchange: true,
    purchase_dates: true,
    show_badge_progress: true,
    show_wishlist_link: true,
    show_wishlist_count: true,
    show_progressbar: true,
    show_backtotop: false,

    profile_showcase_twitch: true,
    profile_showcase_own_twitch: false,
    profile_showcase_twitch_profileonly: false,
    profile_bg: "",
    profile_bg_fetched: false,
    profile_theme: null,

    itad_disconnect_popup: true,
    itad_sync_library: true,
    itad_sync_wishlist: true,
    itad_sync_ignored: false,
    add_to_waitlist: false,
    collection_banner_notowned: false,
    itad_sync_notes: false,

    ai_enabled: true,
    show_vaporlens_summary: true,

    context_steam_store: false,
    context_steam_lucky: false,
    context_steam_market: false,
    context_itad: false,
    context_steamdb: false,
    context_steamdb_instant: false,
    context_protondb: false,
    context_steam_keys: false,
};


type TListener = () => void;

class Event {
    private listeners: Set<TListener> = new Set();

    addListener(listener: TListener): void {
        this.listeners.add(listener);
    }

    removeListener(listener: TListener): void {
        this.listeners.delete(listener);
    }

    invoke(): void {
        for (const listener of this.listeners) {
            listener();
        }
    }
}

export class SettingsStore {

    private static promise: Promise<void>;

    private static data: SettingsSchema;
    private static storage: StorageInterface<SettingsSchema> = new SyncedStorage<SettingsSchema>();

    public static readonly onSaveStart: Event = new Event();
    public static readonly onSaveEnd: Event = new Event();

    public static async load(): Promise<void> {
        this.data = await this.storage.getObject(DefaultSettings);
    }

    static init(): Promise<void> {
        if (!this.promise) {
            this.promise = this.load();
        }
        return this.promise;
    }

    static getDefault<K extends keyof SettingsSchema>(key: K): SettingsSchema[K] {
        return DefaultSettings[key];
    }

    static get<K extends keyof SettingsSchema>(key: K): SettingsSchema[K] {
        if (!this.data) {
            throw new Error("Settings have not been loaded");
        }

        return this.data[key];
    }

    static async set<K extends SchemaKeys<SettingsSchema>>(key: K, value: SchemaValue<SettingsSchema, K>): Promise<void> {
        this.onSaveStart.invoke();

        this.data[key] = value;
        await this.storage.set(key, value);

        this.onSaveEnd.invoke();
    }

    static remove<K extends SchemaKeys<SettingsSchema>>(key: K): void {
        this.storage.remove(key);
        this.data[key] = structuredClone(DefaultSettings[key]);
    }

    static clear(): void {
        this.storage.remove(...(Object.keys(this.data) as SchemaKeys<SettingsSchema>[]));
        this.data = structuredClone(DefaultSettings);
    }

    static async import(data: Partial<SettingsSchema>): Promise<void> {
        // TODO check data for valid keys and values
        await this.storage.setObject(data);
        await this.load();
    }

    static asObject(): SettingsSchema {
        return structuredClone(this.data);
    }
}

export default (new Proxy(SettingsStore, {
    get<K extends SchemaKeys<SettingsSchema>>(target: typeof SettingsStore, prop: K): SchemaValue<SettingsSchema, K> {
        return target.get(prop);
    },

    set<K extends SchemaKeys<SettingsSchema>>(target: typeof SettingsStore, prop: K, value: SchemaValue<SettingsSchema, K>): boolean {
        target.set(prop, value);
        return true;
    }
})) as unknown as SettingsSchema;
