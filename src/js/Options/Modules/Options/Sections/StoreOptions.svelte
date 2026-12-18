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
        __options_horizontalscrolling,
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
        __store,
        __tagShort,
        __wishlist,
    } from "@Strings/_strings";
    import Settings, {type SettingsSchema, SettingsStore, DefaultSettings} from "@Core/Storage/Settings.svelte.js";
    import ColorToggle from "../Components/ColorToggle.svelte";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import Section from "../Components/Section.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import Select from "../Components/Select.svelte";
    import UserNotesAdapter from "@Content/Modules/UserNotes/UserNotesAdapter";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    interface Props {
        sidebar: Sidebar,
        observer: IntersectionObserver
    }

    let { sidebar, observer }: Props = $props();

    function handleUserNotesAdapterChange(newType: string) {
        UserNotesAdapter.changeAdapter(newType as SettingsSchema['user_notes_adapter']);
    }
</script>


<Section id="store" title={L(__store)} {sidebar} {observer}>
    <h3>{L(__highlight)}</h3>
    <OptionGroup>
        <ColorToggle bind:enabled={Settings.highlight_owned}
                     color={Settings.highlight_owned_color}
                     defaultColor={DefaultSettings.highlight_owned_color}
                     onchange={color => Settings.highlight_owned_color = color}>
            {L(__options_owned)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.highlight_wishlist}
                     color={Settings.highlight_wishlist_color}
                     defaultColor={DefaultSettings.highlight_wishlist_color}
                     onchange={color => Settings.highlight_wishlist_color = color}>
            {L(__options_wishlist)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.highlight_followed}
                     color={Settings.highlight_followed_color}
                     defaultColor={DefaultSettings.highlight_followed_color}
                     onchange={color => Settings.highlight_followed_color = color}>
            {L(__options_followed)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.highlight_notinterested}
                     color={Settings.highlight_notinterested_color}
                     defaultColor={DefaultSettings.highlight_notinterested_color}
                     onchange={color => Settings.highlight_notinterested_color = color}>
            {L(__notinterested)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.highlight_ignored_owned}
                     color={Settings.highlight_ignored_owned_color}
                     defaultColor={DefaultSettings.highlight_ignored_owned_color}
                     onchange={color => Settings.highlight_ignored_owned_color = color}>
            {L(__ignoredOwned)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.highlight_collection}
                     color={Settings.highlight_collection_color}
                     defaultColor={DefaultSettings.highlight_collection_color}
                     onchange={color => Settings.highlight_collection_color = color}>
            {L(__options_collection)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.highlight_waitlist}
                     color={Settings.highlight_waitlist_color}
                     defaultColor={DefaultSettings.highlight_waitlist_color}
                     onchange={color => Settings.highlight_waitlist_color = color}>
            {L(__options_waitlist)}
        </ColorToggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.highlight_excludef2p}>{L(__options_excludef2p)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_tag)}</h3>
    <OptionGroup>
        <ColorToggle bind:enabled={Settings.tag_owned}
                     color={Settings.tag_owned_color}
                     defaultColor={DefaultSettings.tag_owned_color}
                     onchange={color => Settings.tag_owned_color = color}>
            {L(__options_owned)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.tag_wishlist}
                     color={Settings.tag_wishlist_color}
                     defaultColor={DefaultSettings.tag_wishlist_color}
                     onchange={color => Settings.tag_wishlist_color = color}>
            {L(__options_wishlist)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.tag_followed}
                     color={Settings.tag_followed_color}
                     defaultColor={DefaultSettings.tag_followed_color}
                     onchange={color => Settings.tag_followed_color = color}>
            {L(__options_followed)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.tag_notinterested}
                     color={Settings.tag_notinterested_color}
                     defaultColor={DefaultSettings.tag_notinterested_color}
                     onchange={color => Settings.tag_notinterested_color = color}>
            {L(__notinterested)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.tag_ignored_owned}
                     color={Settings.tag_ignored_owned_color}
                     defaultColor={DefaultSettings.tag_ignored_owned_color}
                     onchange={color => Settings.tag_ignored_owned_color = color}>
            {L(__ignoredOwned)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.tag_collection}
                     color={Settings.tag_collection_color}
                     defaultColor={DefaultSettings.tag_collection_color}
                     onchange={color => Settings.tag_collection_color = color}>
            {L(__options_collection)}
        </ColorToggle>

        <ColorToggle bind:enabled={Settings.tag_waitlist}
                     color={Settings.tag_waitlist_color}
                     defaultColor={DefaultSettings.tag_waitlist_color}
                     onchange={color => Settings.tag_waitlist_color = color}>
            {L(__options_waitlist)}
        </ColorToggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.tag_short}>{L(__tagShort)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_userNotes_userNotes)}</h3>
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

    <h3>{L(__wishlist)}</h3>
    <OptionGroup>
        <Toggle bind:value={Settings.showemptywishlist}>{L(__options_showEmptyWishlist)}</Toggle>
        <Toggle bind:value={Settings.showwishliststats}>{L(__options_showWishlistStats)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_general)}</h3>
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
</Section>
