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
    import SettingsPage from "@Options/Modules/Options/SettingsPage.svelte";

    let initialLoad: Promise<void>|null = $state(null);

    let page = $state("");
    let selected: string = $state("");

    // svelte-ignore non_reactive_update
    let observer: IntersectionObserver;

    onMount(() => {
        initialLoad = (async () => {
            await SettingsStore.init();
            await Localization.init(null);
        })();

        observer = new IntersectionObserver((entries) => {
            let ratio: number = 0;

            for (const entry of entries) {
                if (entry.isIntersecting && entry.intersectionRatio > ratio) {
                    ratio = entry.intersectionRatio;
                    selected = entry.target.id;
                }
            }
        }, {
            threshold: 0.2
        });
    });
</script>


<svelte:head>
    {#if initialLoad}
        {#await initialLoad then _}
            <title>Augmented Steam {L(__thewordoptions)}</title>
        {/await}
    {/if}
</svelte:head>


{#if initialLoad}
    {#await initialLoad then _}
        <Header bind:page />

        <main>
            {#if page === "changelog"}
                <div>
                    <Changelog />
                </div>
            {:else if page === "about"}
                <About {observer} {selected} />
            {:else}
                <SettingsPage {observer} {selected} />
            {/if}
        </main>

        <Footer />
    {/await}
{/if}


<style>
    main {
        position: relative;
        width: var(--page-width);
        min-height: 100vh;
        margin: auto;
        font-size: var(--text-size);
        padding-bottom: 200px;
        display: grid;
        grid-template-columns: 1fr 220px;
        grid-template-areas: "main menu";
        gap: var(--spacing-4);
        align-items: flex-start;
    }
</style>
