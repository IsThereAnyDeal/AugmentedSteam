<script lang="ts">
    import {__profile_bg_override, __save} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import LargeSteamButton from "@Content/Steam/LargeSteamButton.svelte";

    interface Props {
        onsave: () => void
    }

    let { onsave }: Props = $props();
</script>


<div>
    {L(__profile_bg_override)}
    <LargeSteamButton onclick={onsave}>
        {L(__save)}
    </LargeSteamButton>
</div>


<style>
    div {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 400px;
        padding: 10px 20px;
        margin: auto;
        position: fixed;
        left: 0;
        right: 0;
        bottom: 50px;
        box-shadow: 0 0 15px black;
        border-radius: 2px;
        background: hsla(from #171d25 h s l / 0.9);
    }
</style>
