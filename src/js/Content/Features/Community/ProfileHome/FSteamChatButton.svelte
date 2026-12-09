<script lang="ts">
    import SteamChatIcon from "@Content/Icons/SteamChatIcon.svelte";

    interface Props {
        sendButton: HTMLElement;
        steamid: string;
        accountid: number;
    }

    let { steamid, accountid }: Props = $props();

    function onclick() {
        window.location.assign(`steam://friends/message/${steamid}`);
    }
</script>


<button type="button" {onclick}>
    <SteamChatIcon />
</button>


<style>
    button {
        border: 0;
        outline: 0;
        color: inherit;
        transition: background 200ms, color 200ms;
        font-size: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 2px;
        width: 30px;
        background: var(--btn-background, rgba(0, 0, 0, 0.5));
        cursor: pointer;

        &:hover {
            color: white;
            background: var(--btn-background-hover, #417a9b);
        }
    }
</style>
