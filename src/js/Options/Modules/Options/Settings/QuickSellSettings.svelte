<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {__options_quickinv, __options_quickinvDiff, __theworddefault} from "@Strings/_strings";
    import SubOptions from "../Components/SubOptions.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import Settings, {SettingsStore} from "@Core/Storage/Settings.svelte";

    function handleDefault() {
        SettingsStore.remove("quickinv_diff");
    }
</script>


<Toggle bind:value={Settings.quickinv}>{L(__options_quickinv)}</Toggle>

{#if Settings.quickinv}
    <SubOptions>
        <div>
            <label>
                <span>{L(__options_quickinvDiff)}</span>
                <input type="number" class="inpt" step="0.01" bind:value={Settings.quickinv_diff}>
            </label>
            <button type="button" class="btn" onclick={handleDefault}>{L(__theworddefault)}</button>
        </div>
    </SubOptions>
{/if}


<style>
    div {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    label > span {
        display: block;
        font-size: 0.92em;
    }
</style>
