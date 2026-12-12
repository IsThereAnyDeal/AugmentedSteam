<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __itad_enableSyncIgnored,
        __itad_enableSyncLibrary,
        __itad_enableSyncWishlist,
        __itad_showDisconnectPopup,
        __itad_syncEvents,
        __options_addToWaitlist,
        __options_collectionBannerNotOwned,
        __options_userNotes_userNotes,
        __userNote_syncInfo_1,
        __userNote_syncInfo_2,
        __userNote_syncInfo_3,
        __userNote_syncOption,
    } from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte.js";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import Section from "../Components/Section.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import ITADConnection from "../Settings/ITADConnection.svelte";
    import NotesSyncControls from "@Options/Modules/Options/Settings/NotesSyncControls.svelte";
    import ITADApiFacade from "@Content/Facades/ITADApiFacade";
    import SyncEvents from "@Options/Modules/Options/Settings/SyncEvents.svelte";
    import {onMount} from "svelte";
    import type {TSyncEvent} from "@Background/Modules/IsThereAnyDeal/_types";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    interface Props {
        sidebar: Sidebar,
        observer: IntersectionObserver
    }

    let { sidebar, observer }: Props = $props();

    let isConnected: boolean = $state(false);
    let events: TSyncEvent[] = $state([]);

    async function loadSyncEvents(): Promise<void> {
        events = await ITADApiFacade.getSyncEvents();
    }

    onMount(() => {
        loadSyncEvents();
    });
</script>


<Section id="itad" title="IsThereAnyDeal" {sidebar} {observer}>
    <OptionGroup>
        <ITADConnection bind:isConnected
                        onsync={loadSyncEvents}
                        onconnection={loadSyncEvents}
        />

        <Toggle bind:value={Settings.itad_disconnect_popup}>{L(__itad_showDisconnectPopup)}</Toggle>
    </OptionGroup>

    <h3>Collection</h3>

    <OptionGroup>
        <Toggle bind:value={Settings.itad_sync_library}>{L(__itad_enableSyncLibrary)}</Toggle>
        <Toggle bind:value={Settings.collection_banner_notowned}>{L(__options_collectionBannerNotOwned)}</Toggle>
    </OptionGroup>

    <h3>Waitlist</h3>

    <OptionGroup>
        <Toggle bind:value={Settings.itad_sync_wishlist}>{L(__itad_enableSyncWishlist)}</Toggle>
        <Toggle bind:value={Settings.add_to_waitlist}>{L(__options_addToWaitlist)}</Toggle>
    </OptionGroup>

    <h3>Ignore List</h3>

    <OptionGroup>
        <Toggle bind:value={Settings.itad_sync_ignored}>{L(__itad_enableSyncIgnored)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_userNotes_userNotes)}</h3>
    <div class="box box--text">
        <p>{L(__userNote_syncInfo_1)}</p>
        <p>{L(__userNote_syncInfo_2)}</p>
        <p>{L(__userNote_syncInfo_3)}</p>
    </div>

    <OptionGroup>
        <NotesSyncControls {isConnected} on:syncEvent={loadSyncEvents} />
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.itad_sync_notes}>{L(__userNote_syncOption)}</Toggle>
    </OptionGroup>

    {#if events}
        <h3>{L(__itad_syncEvents)}</h3>
        <SyncEvents {events} />
    {/if}
</Section>
