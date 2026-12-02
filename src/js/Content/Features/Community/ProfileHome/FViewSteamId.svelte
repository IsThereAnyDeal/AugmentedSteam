<script lang="ts">
    import {__viewSteamid} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import {mount, unmount} from "svelte";
    import SteamIdModal from "@Content/Features/Community/ProfileHome/Components/SteamIdModal.svelte";

    interface Props {
        ids: Array<string|null>,
        personaName: string
        ownProfile?: boolean,
    }

    let { ids, personaName, ownProfile = false }: Props = $props();

    async function showDialog(): Promise<void> {
        const modal = mount(SteamIdModal, {
            target: document.body,
            props: {
                ids,
                personaName,
                onclose: () => unmount(modal)
            }
        });
    }
</script>


<!--
 This feature largely relies on Steam styling, so certain a11y warnings have been disabled.
-->
{#if ownProfile}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_missing_attribute -->
    <a class="btn_profile_action btn_medium" onclick={showDialog} tabindex="0" role="button">
        <span>{L(__viewSteamid)}</span>
    </a>
{:else}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_missing_attribute -->
    <a class="popup_menu_item" onclick={showDialog} tabindex="0" role="button">
        <img src="https://community.cloudflare.steamstatic.com/public/images/skin_1/iconForums.png" alt="icon">&nbsp; {L(__viewSteamid)}
    </a>
{/if}
