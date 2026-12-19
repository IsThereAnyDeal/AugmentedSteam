<script lang="ts">
    import {
        __always,
        __never,
        __options_addAnotherRegion,
        __options_regionalHideworld,
        __options_regionalOnwishlist,
        __options_regionalPriceMouse,
        __options_regionalPriceOn,
        __thewordclear,
        __theworddefault
    } from "@Strings/_strings";
    import Toggle from "../Components/Toggle.svelte";
    import {onMount} from "svelte";
    import Settings, {SettingsStore} from "@Core/Storage/Settings.svelte";
    import LocalizedCountryList from "../Components/LocalizedCountryList";
    import Select from "../Components/Select.svelte";
    import {L} from "@Core/Localization/Localization";
    import DeleteIcon from "../../Icons/DeleteIcon.svelte";
    import {slide} from "svelte/transition";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import FlagIcon from "@Icons/FlagIcon.svelte";

    let localizedCountries: [string, string][] = $state([]);
    let selection: string[] = $state([]);

    function add() {
        selection.push("us");
        Settings.regional_countries = $state.snapshot(selection);
    }

    function reset() {
        SettingsStore.remove("regional_countries");
    }

    function clear() {
        Settings.regional_countries = [];
    }

    function handleRemove(index: number) {
        selection.splice(index, 1);
        Settings.regional_countries = $state.snapshot(selection);
    }

    function onchange(index: number, country: string) {
        selection.splice(index, 1, country);
        Settings.regional_countries = $state.snapshot(selection);
    }

    onMount(() => {
        localizedCountries = LocalizedCountryList()
            .sort(([, a], [, b]) => a.localeCompare(b));
    });

    $effect(() => {
        selection = Settings.regional_countries;
    });
</script>


<OptionGroup>
    <Select bind:value={Settings.showregionalprice} label={L(__options_regionalPriceOn)} options={[
        ["mouse", L(__options_regionalPriceMouse)],
        ["always", L(__always)],
        ["off", L(__never)]
    ]} />
</OptionGroup>

{#if Settings.showregionalprice === "mouse"}
    <div class="group" transition:slide={{axis: "y", duration: 200}}>
        <OptionGroup>
            <Toggle bind:value={Settings.regional_hideworld}>{L(__options_regionalHideworld)}</Toggle>
        </OptionGroup>
    </div>
{/if}

{#if Settings.showregionalprice !== "off"}
    <div class="group" transition:slide={{axis: "y", duration: 200}}>
        <OptionGroup>
            <Toggle bind:value={Settings.regional_onwishlist}>{L(__options_regionalOnwishlist)}</Toggle>
        </OptionGroup>
    </div>
    <div class="group" transition:slide={{axis: "y", duration: 200}}>
        <OptionGroup>
            <div>
                {#each selection as country, index}
                    <div class="option">
                        <FlagIcon {country} />
                        <Select value={country} options={localizedCountries} onchange={value => onchange(index, value)} />
                        <button type="button" onclick={() => handleRemove(index)}>
                            <DeleteIcon />
                        </button>
                    </div>
                {/each}
            </div>

            <div class="buttons">
                <button type="button" class="btn" onclick={add}>{L(__options_addAnotherRegion)}</button>
                <button type="button" class="btn" onclick={reset}>{L(__theworddefault)}</button>
                <button type="button" class="btn" onclick={clear}>{L(__thewordclear)}</button>
            </div>
        </OptionGroup>
    </div>
{/if}


<style>
    .group {
        border-top: 1px solid #262833;
    }

    .option {
        display: flex;
        align-items: center;
    }

    .buttons {
        margin-top: var(--spacing-3);
        display: flex;
        justify-content: flex-start;
        gap: var(--spacing-3);
    }
</style>
