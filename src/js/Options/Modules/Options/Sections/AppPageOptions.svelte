<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __achievements_option,
        __options_apppage,
        __options_completionistme,
        __options_drm,
        __options_exfgls,
        __options_hltb,
        __options_itadlinks,
        __options_metacritic,
        __options_opencritic,
        __options_pcgw,
        __options_preventVideoPause,
        __options_protondb,
        __options_purchaseDates,
        __options_showBadgeProgress,
        __options_showPackageInfo,
        __options_showPlayersInfo,
        __options_showSteampeek,
        __options_showViewInLibrary,
        __options_showYoutubegameplay,
        __options_showYoutubereviews,
        __options_steamdb,
        __options_storeGeneralThirdparty,
        __options_storeSteamcards,
        __options_supportinfo,
        __options_tabtitleAppnameFirst,
        __options_twitch,
        __options_wsgf,
        __options_youtube,
    } from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte.js";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import Section from "../Components/Section.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import CustomLinks from "../Settings/CustomLinks.svelte";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    interface Props {
        sidebar: Sidebar,
        observer: IntersectionObserver
    }

    let { sidebar, observer }: Props = $props();
</script>


<Section id="app" title={L(__options_apppage)} {sidebar} {observer}>
    <OptionGroup>
        <Toggle bind:value={Settings.showsupportinfo}>{L(__options_supportinfo)}</Toggle>
        <Toggle bind:value={Settings.showdrm}>{L(__options_drm)}</Toggle>
        <Toggle bind:value={Settings.showviewinlibrary}>{L(__options_showViewInLibrary)}</Toggle>
        <Toggle bind:value={Settings.show_package_info}>{L(__options_showPackageInfo)}</Toggle>
        <Toggle bind:value={Settings.showachinstore}>{L(__achievements_option)}</Toggle>
        <Toggle bind:value={Settings.purchase_dates}>{L(__options_purchaseDates)}</Toggle>
        <Toggle bind:value={Settings.show_badge_progress}>{L(__options_showBadgeProgress)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.prevent_video_pause}>{L(__options_preventVideoPause)}</Toggle>
        <Toggle bind:value={Settings.tabtitle_appname_first}>{L(__options_tabtitleAppnameFirst)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_storeGeneralThirdparty)}</h3>
    <OptionGroup>
        <Toggle bind:value={Settings.exfgls}>{L(__options_exfgls)}</Toggle>
        <Toggle bind:value={Settings.showmcus}>{L(__options_metacritic)}</Toggle>
        <Toggle bind:value={Settings.showoc}>{L(__options_opencritic)}</Toggle>
        <Toggle bind:value={Settings.showhltb}>{L(__options_hltb)}</Toggle>
        <Toggle bind:value={Settings.showwsgf}>{L(__options_wsgf)}</Toggle>
        <Toggle bind:value={Settings.show_players_info}>{L(__options_showPlayersInfo)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.show_steampeek}>{L(__options_showSteampeek)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.showitadlinks}>{L(__options_itadlinks)}</Toggle>
        <Toggle bind:value={Settings.showsteamdb}>{L(__options_steamdb)}</Toggle>
        <Toggle bind:value={Settings.showsteamcardexchange}>{L(__options_storeSteamcards)}</Toggle>
        <Toggle bind:value={Settings.showprotondb}>{L(__options_protondb)}</Toggle>
        <Toggle bind:value={Settings.showcompletionistme}>{L(__options_completionistme)}</Toggle>
        <Toggle bind:value={Settings.showpcgw}>{L(__options_pcgw)}</Toggle>
        <Toggle bind:value={Settings.showtwitch}>{L(__options_twitch)}</Toggle>
        <Toggle bind:value={Settings.showyoutube}>{L(__options_youtube)}</Toggle>
        <Toggle bind:value={Settings.showyoutubegameplay}>{L(__options_showYoutubegameplay)}</Toggle>
        <Toggle bind:value={Settings.showyoutubereviews}>{L(__options_showYoutubereviews)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <CustomLinks links={Settings.app_custom_link} onsave={links => Settings.app_custom_link = links} />
    </OptionGroup>
</Section>
