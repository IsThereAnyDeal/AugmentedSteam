<script lang="ts">
    import {
        __connected,
        __disconnected,
        __error,
        __itad_info_itadSteam,
        __itad_info_steamItad,
        __loading,
        __status
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import {onMount} from "svelte";
    import ITADApiFacade from "@Content/Facades/ITADApiFacade";
    import ITADSyncStatus from "@Content/Modules/Widgets/ITADSync/ITADSyncStatus.svelte";
    import ESyncStatus from "@Core/Sync/ESyncStatus";
    import Settings from "@Core/Storage/Settings.svelte";

    interface Props {
        isConnected?: boolean,
        onconnection: () => void,
        onsync: () =>void
    }

    let {
        isConnected = $bindable(false),
        onconnection,
        onsync
    }: Props = $props();

    let promise: Promise<void> = $state(new Promise(() => {}));

    let statusComponent = $state() as ITADSyncStatus;
    let status: ESyncStatus|undefined = $state(undefined);

    function onauthorize(): void {
        promise = (async () => {
            await ITADApiFacade.authorize();
            isConnected = true;
            onconnection();
        })();
        statusComponent.updateLastImport();
    }

    function ondisconnect(): void {
        promise = (async () => {
            await ITADApiFacade.disconnect();
            isConnected = false;
            onconnection();
        })();
        statusComponent.updateLastImport();
    }

    onMount(() => {
        promise = (async () => {
            isConnected = await ITADApiFacade.isConnected();
        })();
        statusComponent.updateLastImport();
    });
</script>


{#await promise}
    {L(__loading)}
{:then _}
    {#if isConnected}
        <button type="button" class="connected" onclick={ondisconnect}>
            <span class="label">{L(__status)}</span>
            <span class="status">{L(__connected)}</span>
        </button>
    {:else}
        <button type="button" onclick={onauthorize}>
            <span class="label">{L(__status)}</span>
            <span class="status">{L(__disconnected)}</span>
        </button>
    {/if}
{:catch e_}
    {L(__error)}
{/await}

<div class="info">
    <div class="box box--text">
        <p>{L(__itad_info_itadSteam)}</p>
        <p>{L(__itad_info_steamItad)}</p>
    </div>

    <div class="sync box box--text">
        <ITADSyncStatus bind:this={statusComponent}
                        enableSync={Settings.itad_sync_library || Settings.itad_sync_wishlist || Settings.itad_sync_ignored}
                        {isConnected} {status} {onsync} />
    </div>
</div>


<style>
    button {
        --color: var(--color-error);
        gap: 0 50px ;
        padding: var(--spacing-4);
        border-radius: var(--r2);
        border: 1px solid #333643;
        text-align: left;
        align-items: center;
        color: var(--text-bright);
        width: 100%;
        background: #1a1c21 radial-gradient(circle at right, hsla(from var(--color) h s l / 0.1), transparent);

        &:hover {
            border: 1px solid var(--accent);
        }

        &.connected {
            --color: var(--color-success)
        }
    }

    .label {
        font-family: "Roboto", sans-serif;
        color: var(--text-color);
        font-size: 1rem;
    }

    .status {
        display: block;
        font-size: 1.2em;
        color: var(--color);
    }

    .info {
        margin: var(--spacing-2) 0 var(--spacing-4);
        display: grid;
        grid-template-columns: auto 160px;
        gap: var(--spacing-2);
    }

    p {
        margin: 0;

        & + p {
            margin-top: 0.8em;
        }
    }
</style>
