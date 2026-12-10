<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __highlight,
        __ignoredOwned,
        __notinterested,
        __options_collection,
        __options_excludef2p,
        __options_followed,
        __options_general,
        __options_homepageDefaultTab,
        __options_homepageDefaultTabFree,
        __options_homepageDefaultTabNewreleases,
        __options_homepageDefaultTabRemember,
        __options_homepageDefaultTabSpecials,
        __options_homepageDefaultTabTopsellers,
        __options_homepageDefaultTabUpcoming,
        __options_horizontalscrolling,
        __options_oneclickremovewl,
        __options_owned,
        __options_removebroadcasts,
        __options_showAlternativeLinuxIcon,
        __options_showEarlyAccess,
        __options_showEmptyWishlist,
        __options_showWishlistStats,
        __options_skipGotSteam,
        __options_tag,
        __options_userNotes_app,
        __options_userNotes_loc,
        __options_userNotes_local,
        __options_userNotes_syncedStorage,
        __options_userNotes_userNotes,
        __options_userNotes_wishlist,
        __options_waitlist,
        __options_wishlist,
        __tagShort,
        __wishlist,
    } from "@Strings/_strings";
    import Settings, {type SettingsSchema, SettingsStore} from "@Core/Storage/Settings.svelte";
    import ColorToggle from "./Components/ColorToggle.svelte";
    import OptionGroup from "./Components/OptionGroup.svelte";
    import Section from "./Components/Section.svelte";
    import Toggle from "./Components/Toggle.svelte";
    import Select from "./Components/Select.svelte";
    import UserNotesAdapter from "@Content/Modules/UserNotes/UserNotesAdapter";

    function handleUserNotesAdapterChange(newType: string) {
        UserNotesAdapter.changeAdapter(newType as SettingsSchema['user_notes_adapter']);
    }
</script>


<div>
    <Section title={L(__highlight)}>
        <OptionGroup>
            <ColorToggle bind:enabled={Settings.highlight_owned}
                         bind:color={Settings.highlight_owned_color}
                         defaultColor={SettingsStore.getDefault("highlight_owned_color")}>
                {L(__options_owned)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.highlight_wishlist}
                         bind:color={Settings.highlight_wishlist_color}
                         defaultColor={SettingsStore.getDefault("highlight_wishlist_color")}>
                {L(__options_wishlist)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.highlight_followed}
                         bind:color={Settings.highlight_followed_color}
                         defaultColor={SettingsStore.getDefault("highlight_followed_color")}>
                {L(__options_followed)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.highlight_notinterested}
                         bind:color={Settings.highlight_notinterested_color}
                         defaultColor={SettingsStore.getDefault("highlight_notinterested_color")}>
                {L(__notinterested)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.highlight_ignored_owned}
                         bind:color={Settings.highlight_ignored_owned_color}
                         defaultColor={SettingsStore.getDefault("highlight_ignored_owned_color")}>
                {L(__ignoredOwned)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.highlight_collection}
                         bind:color={Settings.highlight_collection_color}
                         defaultColor={SettingsStore.getDefault("highlight_collection_color")}>
                {L(__options_collection)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.highlight_waitlist}
                         bind:color={Settings.highlight_waitlist_color}
                         defaultColor={SettingsStore.getDefault("highlight_waitlist_color")}>
                {L(__options_waitlist)}
            </ColorToggle>
        </OptionGroup>

        <OptionGroup>
            <Toggle bind:value={Settings.highlight_excludef2p}>{L(__options_excludef2p)}</Toggle>
        </OptionGroup>
    </Section>

    <Section title={L(__options_tag)}>
        <OptionGroup>
            <ColorToggle bind:enabled={Settings.tag_owned}
                         bind:color={Settings.tag_owned_color}
                         defaultColor={SettingsStore.getDefault("tag_owned_color")}>
                {L(__options_owned)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.tag_wishlist}
                         bind:color={Settings.tag_wishlist_color}
                         defaultColor={SettingsStore.getDefault("tag_wishlist_color")}>
                {L(__options_wishlist)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.tag_followed}
                         bind:color={Settings.tag_followed_color}
                         defaultColor={SettingsStore.getDefault("tag_followed_color")}>
                {L(__options_followed)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.tag_notinterested}
                         bind:color={Settings.tag_notinterested_color}
                         defaultColor={SettingsStore.getDefault("tag_notinterested_color")}>
                {L(__notinterested)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.tag_ignored_owned}
                         bind:color={Settings.tag_ignored_owned_color}
                         defaultColor={SettingsStore.getDefault("tag_ignored_owned_color")}>
                {L(__ignoredOwned)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.tag_collection}
                         bind:color={Settings.tag_collection_color}
                         defaultColor={SettingsStore.getDefault("tag_collection_color")}>
                {L(__options_collection)}
            </ColorToggle>

            <ColorToggle bind:enabled={Settings.tag_waitlist}
                         bind:color={Settings.tag_waitlist_color}
                         defaultColor={SettingsStore.getDefault("tag_waitlist_color")}>
                {L(__options_waitlist)}
            </ColorToggle>
        </OptionGroup>

        <OptionGroup>
            <Toggle bind:value={Settings.tag_short}>{L(__tagShort)}</Toggle>
        </OptionGroup>
    </Section>

    <Section title={L(__options_userNotes_userNotes)}>
        <OptionGroup>
            <Toggle bind:value={Settings.user_notes_app}>{L(__options_userNotes_app)}</Toggle>
            <Toggle bind:value={Settings.user_notes_wishlist}>{L(__options_userNotes_wishlist)}</Toggle>
        </OptionGroup>
        <OptionGroup>
            <Select value={Settings.user_notes_adapter} label={L(__options_userNotes_loc)} options={[
                ["idb", L(__options_userNotes_local)],
                ["synced_storage", L(__options_userNotes_syncedStorage)]
            ]} onchange={handleUserNotesAdapterChange} />
        </OptionGroup>
    </Section>

    <Section title={L(__wishlist)}>
        <OptionGroup>
            <Toggle bind:value={Settings.showemptywishlist}>{L(__options_showEmptyWishlist)}</Toggle>
            <Toggle bind:value={Settings.showwishliststats}>{L(__options_showWishlistStats)}</Toggle>
        </OptionGroup>

        <OptionGroup>
            <Toggle bind:value={Settings.oneclickremovewl}>{L(__options_oneclickremovewl)}</Toggle>
        </OptionGroup>
    </Section>

    <Section title={L(__options_general)}>
        <OptionGroup>
            <Toggle bind:value={Settings.show_early_access}>{L(__options_showEarlyAccess)}</Toggle>
            <Toggle bind:value={Settings.show_alternative_linux_icon}>{L(__options_showAlternativeLinuxIcon)}</Toggle>
        </OptionGroup>

        <OptionGroup>
            <Toggle bind:value={Settings.removebroadcasts}>{L(__options_removebroadcasts)}</Toggle>
        </OptionGroup>

        <OptionGroup>
            <Toggle bind:value={Settings.horizontalscrolling}>{L(__options_horizontalscrolling)}</Toggle>
        </OptionGroup>

        <OptionGroup>
            <Toggle bind:value={Settings.skip_got_steam}>{L(__options_skipGotSteam)}</Toggle>
        </OptionGroup>

        <OptionGroup>
            <Select bind:value={Settings.homepage_tab_selection} label={L(__options_homepageDefaultTab)} options={[
                ["remember", L(__options_homepageDefaultTabRemember)],
                ["tab_newreleases_content_trigger", L(__options_homepageDefaultTabNewreleases)],
                ["tab_topsellers_content_trigger", L(__options_homepageDefaultTabTopsellers)],
                ["tab_upcoming_content_trigger", L(__options_homepageDefaultTabUpcoming)],
                ["tab_specials_content_trigger", L(__options_homepageDefaultTabSpecials)],
                ["tab_trendingfree_content_trigger", L(__options_homepageDefaultTabFree)]
            ]} />
        </OptionGroup>
    </Section>
</div>
