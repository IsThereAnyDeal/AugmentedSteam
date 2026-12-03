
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
    override_price: "auto"|string,
    showregionalprice: "mouse"|"always"|"off",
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

    installsteam: "show"|"hide"|"replace",
    openinnewtab: boolean,
    keepssachecked: boolean,
    showemptywishlist: boolean,
    user_notes_app: boolean,
    user_notes_wishlist: boolean,
    user_notes_simple: boolean,
    showwishliststats: boolean,
    oneclickremovewl: boolean,
    user_notes_adapter: "synced_storage"|"idb",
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
    hideannouncementcomments: boolean|null,
    showachinstore: boolean,
    hideactivelistings: boolean,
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
    profile_pinned_bg: boolean,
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
    }|null,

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
