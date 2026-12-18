<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __hide, __options_autoRedirectLanguage,
        __options_contextMenu,
        __options_disablelinkfilter,
        __options_general,
        __options_installSteamButton, __options_misc_community, __options_misc_info, __options_misc_store,
        __options_openinnewtab,
        __options_replaceViewClient,
        __options_sendAgeInfo,
        __options_showBacktotop,
        __options_versionShow,
        __show,
        __showProgressbar,
    } from "@Strings/_strings";
    import Section from "../Components/Section.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import Select from "../Components/Select.svelte";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import Settings from "@Core/Storage/Settings.svelte.js";
    import ContextMenuOptions from "@Options/Modules/Options/Settings/ContextMenuOptions.svelte";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    interface Props {
        sidebar: Sidebar,
        observer: IntersectionObserver
    }

    let { sidebar, observer }: Props = $props();
</script>


<Section id="general" title={L(__options_general)} {sidebar} {observer}>
    <OptionGroup>
        <Toggle bind:value={Settings.version_show}>{L(__options_versionShow)}</Toggle>
        <Toggle bind:value={Settings.show_backtotop}>{L(__options_showBacktotop)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.send_age_info}>{L(__options_sendAgeInfo)}</Toggle>
        <Toggle bind:value={Settings.disablelinkfilter}>{L(__options_disablelinkfilter)}</Toggle>
        <Toggle bind:value={Settings.openinnewtab}>{L(__options_openinnewtab)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.auto_redirect_language}>{L(__options_autoRedirectLanguage)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Select bind:value={Settings.installsteam} label={L(__options_installSteamButton)} options={[
            ["show", L(__show)],
            ["hide", L(__hide)],
            ["replace", L(__options_replaceViewClient)]
        ]} />
    </OptionGroup>

    <OptionGroup>
        <p>{L(__options_misc_info)}</p>
        <Toggle bind:value={Settings.misc_store}>{L(__options_misc_store)}</Toggle>
        <Toggle bind:value={Settings.misc_community}>{L(__options_misc_community)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_contextMenu)}</h3>
    <ContextMenuOptions />
</Section>


<style>
    p {
        margin: var(--spacing-3) var(--spacing-4);
        color: var(--text-sub);
        font-size: 13px;
        line-height: 1.5;
    }
</style>