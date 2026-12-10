<script lang="ts">
    import {__thewordoptions} from "@Strings/_strings";
    import {onMount} from "svelte";
    import Header from "./Modules/Header.svelte";
    import Footer from "./Modules/Footer.svelte";
    import Localization, {L} from "@Core/Localization/Localization";
    import {SettingsStore} from "@Core/Storage/Settings.svelte";
    import "./options.css";
    import Changelog from "./Modules/Changelog/Changelog.svelte";
    import About from "./Modules/About/About.svelte";
    import Sidebar from "./Modules/Sidebar.svelte";
    import GeneralOptions from "./Modules/Options/GeneralOptions.svelte";
    import StoreOptions from "./Modules/Options/StoreOptions.svelte";
    import CommunityOptions from "./Modules/Options/CommunityOptions.svelte";
    import PriceOptions from "./Modules/Options/PriceOptions.svelte";
    import ITADOptions from "./Modules/Options/ITADOptions.svelte";
    import AppPageOptions from "./Modules/Options/AppPageOptions.svelte";
    import LLMOptions from "@Options/Modules/Options/LLMOptions.svelte";

    let initialLoad: Promise<void>|null = $state(null);

    onMount(() => {
        initialLoad = (async () => {
            await SettingsStore.init();
            await Localization.init(null);
        })();
    });

    interface Props {
        section?: string;
    }

    let { section = $bindable((window.location.hash === "")
        ? "general"
        : window.location.hash.substring(1)) }: Props = $props();
</script>


<svelte:head>
    {#if initialLoad}
        {#await initialLoad then _}
            <title>Augmented Steam {L(__thewordoptions)}</title>
        {/await}
    {/if}
</svelte:head>


<Header />

{#if initialLoad}
    {#await initialLoad then _}
        <div class="page">
            <div>
                <GeneralOptions />
                <ITADOptions />
                <StoreOptions />
                <AppPageOptions />
                <PriceOptions />
                <CommunityOptions />
                <LLMOptions />
                {#if true}
                    <!-- -->
                {:else if section === "changelog"}
                    <Changelog />
                {:else if section === "about"}
                    <About />
                {/if}
            </div>

            <Sidebar bind:selected={section} />
        </div>

        <Footer />
    {/await}
{/if}


<style>
    .page {
        position: relative;
        width: var(--page-width);
        display: grid;
        grid-template-columns: 1fr 220px;
        gap: var(--spacing-4);
        align-items: flex-start;
        min-height: 100vh;
        margin: auto;
        font-size: var(--text-size);
        padding-bottom: 200px;
    }
</style>
