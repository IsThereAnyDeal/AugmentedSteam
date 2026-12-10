<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {__options_hidespamcomments, __options_spamcommentregex, __theworddefault} from "@Strings/_strings";
    import Toggle from "../Components/Toggle.svelte";
    import Settings, {SettingsStore} from "@Core/Storage/Settings.svelte";
    import SubOptions from "../Components/SubOptions.svelte";

    function handleDefault() {
        SettingsStore.remove("spamcommentregex");
    }
</script>


<Toggle bind:value={Settings.hidespamcomments}>{L(__options_hidespamcomments)}</Toggle>

{#if Settings.hidespamcomments}
    <SubOptions>
        <div>
            <label>
                <span>{L(__options_spamcommentregex)}</span>
                <input type="text" class="inpt" bind:value={Settings.spamcommentregex}>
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
