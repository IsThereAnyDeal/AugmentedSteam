<script lang="ts">
    import Modal from "@Core/Modals/Contained/Modal.svelte";
    import SteamStoreApiFacade from "@Content/Facades/SteamStoreApiFacade";
    import DynamicStore from "@Content/Modules/Data/DynamicStore";
    import {
        __launchRandom,
        __launchRandomGameError,
        __loading,
        __ok,
        __playGame, __randomGame_another, __randomGame_play,
        __visitStore
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import {onMount} from "svelte";
    import BlockingWaitModal from "@Core/Modals/Contained/BlockingWaitModal.svelte";
    import LargeSteamButton from "@Content/Steam/LargeSteamButton.svelte";
    import ModalButton from "@Core/Modals/Contained/ModalButton.svelte";
    import LoadingElement from "@Content/Features/Common/LoadingElement.svelte";

    interface Props {
        oncancel: () => void
    }

    let { oncancel }: Props = $props();

    let gameid: number = $state(0);
    let gamename: string = $state("");
    let src: string = $state("");

    let promise: Promise<void> = $state(new Promise<void>(() => {}));

    async function fetchGame(): Promise<void> {

        /**
         * Sometimes we get appid for a game that doesn't have a game page, e.g. dlcs, beta packages etc.
         * If that happens, try few more times to get a playable game
         */
        for (let i=0; i < 10; i++) {
            const appid = await DynamicStore.getRandomApp();
            if (!appid) { break; }

            const appdetails = await SteamStoreApiFacade.fetchAppDetails(appid);
            if (appdetails) {
                gameid = appdetails.fullgame?.appid ?? appid;
                gamename = appdetails.fullgame?.name ?? appdetails.name;
                src = appdetails.header_image;
                return;
            }
        }
    }

    function onprimary(): void {
        window.location.assign(`steam://run/${gameid}`)
    }

    function onsecondary(): void {
        window.location.assign(`https://store.steampowered.com/app/${gameid}`)
    }

    function onanother(): void {
        promise = fetchGame();
    }

    onMount(() => {
        promise = fetchGame();
    });
</script>


<Modal title={L(__launchRandom)} showClose {onprimary} {onsecondary} {oncancel}>
    {#await promise}
        <LoadingElement>{L(__loading)}</LoadingElement>
    {:then _}
        <div>
            <div>{L(__playGame, {gamename})}</div>
            <img {src} alt="{gamename} banner">
        </div>

        <div class="buttons">
            <LargeSteamButton onclick={onanother}>{L(__randomGame_another)}</LargeSteamButton>

            <div>
                <ModalButton type="secondary" onclick={onsecondary}>{L(__visitStore)}</ModalButton>
                <ModalButton type="primary" onclick={onprimary}>{L(__randomGame_play)}</ModalButton>
            </div>
        </div>
    {:catch _}
        <div>{L(__launchRandomGameError)}</div>
    {/await}
</Modal>


<style>
    img {
        margin: var(--spacing-3) 0;
    }

    .buttons {
        display: flex;
        justify-content: space-between;

        & div {
            display: flex;
            justify-content: space-between;
            gap: var(--spacing-3);
        }
    }
</style>