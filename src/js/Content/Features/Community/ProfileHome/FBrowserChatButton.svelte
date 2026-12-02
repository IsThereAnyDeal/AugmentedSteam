<script lang="ts">
    import SteamFacade from "@Content/Facades/SteamFacade";
    import WebBrowserChatIcon from "@Content/Icons/WebBrowserChatIcon.svelte";

    interface Props {
        sendButton: HTMLElement;
        steamid: string;
        accountid: number;
    }

    let { steamid, accountid }: Props = $props();

    function onclick() {
        SteamFacade.openFriendChatInWebChat(steamid, accountid);
    }
</script>


<button type="button" {onclick}>
    <WebBrowserChatIcon />
</button>


<style>
    button {
        border: 0;
        outline: 0;
        color: inherit;
        transition: background 200ms, color 200ms;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 2px;
        width: 30px;
        background: rgba(0, 0, 0, 0.5);
        cursor: pointer;

        &:hover {
            color: white;
            background: #417a9b;
        }
    }
</style>
