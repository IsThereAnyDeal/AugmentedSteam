<script lang="ts">
    import {__loading} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import DOMPurify from "dompurify";
    import {onMount} from "svelte";
    import ExtensionResources from "@Core/ExtensionResources";
    import Sidebar from "@Options/Modules/Sidebar.svelte";
    import Section from "@Options/Modules/Options/Components/Section.svelte";

    interface Props {
        observer: IntersectionObserver,
        selected: string
    }

    let { observer, selected }: Props = $props();

    let log: Array<[string, string]> = $state([]);
    let promise: Promise<void> = $state(new Promise(() => {}));

    let sidebar = $state() as Sidebar;

    onMount(() => {
        promise = (async () => {
            log = Object.entries(await ExtensionResources.getJSON("changelog.json"));
        })();
    });
</script>


<Sidebar bind:this={sidebar} {selected} />

<div>
    {#await promise}
        {L(__loading)}
    {:then _}
        {#each log as [version, data]}
            <Section id={version.replaceAll(/\W+/g, "_")} title={version} {sidebar} {observer}>
                <div class="log">{@html DOMPurify.sanitize(data)}</div>
            </Section>
        {/each}
    {/await}
</div>


<style>
    .log {
        line-height: 1.75;
    }
</style>
