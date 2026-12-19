<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __loading,
        __options_advanced_advanced,
        __options_advanced_map_load,
        __options_advanced_map_override, __options_advanced_map_storageNote, __options_advanced_map_updateNote,
        __save, __saved,
        __thewordclear,
    } from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte.js";
    import Section from "../Components/Section.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import {fade, slide} from "svelte/transition";
    import Sidebar from "@Options/Modules/Sidebar.svelte";
    import SelectorMap from "@Content/SelectorMap";
    import LocalStorage from "@Core/Storage/LocalStorage";
    import {onMount} from "svelte";

    interface Props {
        sidebar: Sidebar,
        observer: IntersectionObserver
    }

    let { sidebar, observer }: Props = $props();

    let promise: Promise<void> = $state(new Promise(() => {}));

    let map: string = $state("");
    let saved: boolean = $state(false);
    let timeout: number;

    let valid: boolean = $derived.by(() => {
        const value = map.trim();
        if (value === "") {
            return true;
        }

        try {
            return typeof JSON.parse(value) === "object";
        } catch {}

        return false;
    });

    function onclear(): void {
        map = "";
        LocalStorage.remove("selector_map");
    }

    function onload(): void {
        map = JSON.stringify(SelectorMap, null, 2);
    }

    async function onsave(): Promise<void> {
        let override = null;
        try {
            override = JSON.parse(map.trim());

            if (typeof override !== "object") {
                throw new Error();
            }
        } catch (e) {
            // no handling
        }

        if (!override) {
            await LocalStorage.remove("selector_map");
        } else {
            await LocalStorage.set("selector_map", override);
        }
        saved = true;

        clearTimeout(timeout);
        timeout = setTimeout(() => saved = false, 1000);
    }

    onMount(() => {
        promise = (async () => {
            const current = await LocalStorage.get("selector_map");
            if (current) {
                map = JSON.stringify(current, null, 2);
            }
        })();
    });
</script>


<Section id="advanced" title={L(__options_advanced_advanced)} {sidebar} {observer}>
    <OptionGroup>
        <Toggle bind:value={Settings.override_selector_map}>
            {L(__options_advanced_map_override)}
            <div class="note">{L(__options_advanced_map_updateNote)}</div>
        </Toggle>

        {#await promise}
            {L(__loading)}
        {:then _}
            {#if Settings.override_selector_map}
                <div class="box" transition:slide={{axis: "y", duration: 400}}>
                    <div class="note">{L(__options_advanced_map_storageNote)}</div>
                    <textarea class={["inpt", {invalid: !valid}]} bind:value={map}></textarea>

                    <div class="buttons">
                        <div class="buttons">
                            <button class="btn" type="button" onclick={onclear}>
                                {L(__thewordclear)}
                            </button>

                            <button class="btn" type="button" onclick={onload}>
                                {L(__options_advanced_map_load)}
                            </button>
                        </div>

                        <div class="buttons">
                            {#if saved}
                                <span transition:fade={{duration: 200}}>{L(__saved)}</span>
                            {/if}

                            <button class="btn" type="button" onclick={onsave} disabled={!valid}>
                                {L(__save)}
                            </button>
                        </div>
                    </div>
                </div>
            {/if}
        {/await}
    </OptionGroup>
</Section>


<style>
    textarea {
        font-family: monospace;
        width: 100%;
        height: 600px;
        white-space: pre;
        scrollbar-width: thin;
        margin-bottom: var(--spacing-3);

        &.invalid {
            transition: border-color 400ms;
            border-color: var(--color-error);
        }
    }

    .note {
        color: var(--text-sub);
        font-size: 12px;
    }

    .box {
        margin: var(--spacing-3) 0 var(--spacing-3) var(--spacing-7)
    }

    .buttons {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--spacing-1);
    }
</style>