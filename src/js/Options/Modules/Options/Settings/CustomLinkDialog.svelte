<script lang="ts">
    import {
        __cancel,
        __options_icon, __options_links_common, __options_links_custom,
        __options_links_note,
        __options_links_url,
        __options_name,
        __save
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import Modal from "@Core/Modals/Contained/Modal.svelte";
    import {CustomLinkPreset, getCustomLinkPreset} from "@Core/CustomLinkPresets";
    import type {TCustomLink} from "@Core/Storage/Settings.svelte";

    interface Props {
        type: "store"|"community"
        link: TCustomLink,
        onsave: (name: string, url: string, icon: string) => void,
        oncancel: () => void,
    }

    let { type, link, onsave: onsave_, oncancel }: Props = $props();

    let name = $derived(link.name);
    let url = $derived(link.url);
    let icon = $derived(link.icon);

    let form = $state() as HTMLFormElement;

    function onsave(): void {
        if (!form.reportValidity()) {
            return;
        }
        onsave_(name, url, icon);
    }

    function usePreset(preset: CustomLinkPreset): void {
        const link = getCustomLinkPreset(preset);
        if (!link) {
            return;
        }

        name = link.name;
        url = link.url;
        icon = link.icon;
    }
</script>


<Modal title={L(__options_links_custom)} buttons={{
    primary: L(__save),
    cancel: L(__cancel)
}} onprimary={onsave} {oncancel}>
    <form bind:this={form}>
        <div class="field">
            <div class="title">{L(__options_name)}</div>
            <input type="text" class="inpt" size="30" maxlength="30" placeholder="Name" required bind:value={name}>
        </div>

        <div class="field">
            <div class="title">{L(__options_links_url)}</div>
            <input type="url" class="inpt" placeholder="https://" required bind:value={url}>
            <ul>
                {#if type === "store"}
                    <li>[ID]</li>
                    <li>[APPID]</li>
                    <li>[COMMUNITY-APPID]</li>
                    <li>[NAME]</li>
                    <li>[SLUG-]</li>
                    <li>[SLUG_]</li>
                    <li>[slug-]</li>
                    <li>[slug_]</li>
                {:else if type === "community"}
                    <li>[USER_ID]</li>
                {/if}
            </ul>

            <div class="note">{L(__options_links_note)}</div>
        </div>

        <div class="field">
            <div class="title">{L(__options_icon)}</div>
            <input type="url" class="inpt" placeholder="https://" bind:value={icon}>
        </div>

        <div class="field">
            <div class="title">{L(__options_links_common)}</div>
            <div class="common">
                {#if type === "store"}
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.SteamCardExchange)}>Steam Card Exchange</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.ProtonDb)}>Proton.db</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.CompletionistMe)}>Completionist.me</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.PCGW)}>PCGW</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.Twitch)}>Twitch</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.YouTube)}>YouTube</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.YouTubeGameplay)}>YouTube Gameplay</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.YouTubeReviews)}>YouTube Reviews</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.BarterVg)}>Barter.vg</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.Google)}>Google</button>
                {:else if type === "community"}
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.SteamDbCalc)}>SteamDB</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.SteamGiftsUser)}>SteamGifts</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.SteamTradesUser)}>SteamTrades</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.BackpackTFProfile)}>Backpack.tf</button>
                    <button type="button" onclick={() => usePreset(CustomLinkPreset.SteamRepCn)}>SteamRep CN</button>
                {/if}
            </div>
        </div>
    </form>
</Modal>


<style>
    .field {
        &:last-child {
            margin-bottom: var(--spacing-8);
        }

        & + .field {
            margin-top: var(--spacing-5);
        }

        & .title {
            font-family: "Roboto Condensed", sans-serif;
            color: var(--text-color);
            font-size: 18px;
        }

        & .note {
            border-left: 4px solid var(--accent);
            border-radius: 4px;
            display: flex;
            align-items: center;
            background: hsla(from var(--accent) h s l / 0.2);
            padding: var(--spacing-3);
            color: var(--text-bright);
            font-size: 13px;
            margin-top: var(--spacing-1);
        }
    }

    ul {
        margin: var(--spacing-1) 0 var(--spacing-2) 0;
        padding: 0;
        list-style-type: none;
        display: flex;
        flex-wrap: wrap;
        font-size: 12px;
        color: var(--text-sub);
        gap: var(--spacing-1) 2px;

        & li {
            background: hsla(from var(--input-bg-color) h s l / 0.5);
            padding: 2px 6px;
            border-radius: 2px;
        }
    }

    input[type=url] {
        width: 100%;
    }

    .common {
        display: flex;
        flex-wrap: wrap;
        max-width: 600px;
        gap: 2px var(--spacing-1);

        & button {
            padding: 2px 8px;
            border: 1px solid hsla(from var(--accent) h s l / 0.2);
            border-radius: 2px;
            text-wrap: nowrap;
            transition: background 200ms;

            &:hover {
                background: var(--secondary);
            }
        }
    }
</style>
