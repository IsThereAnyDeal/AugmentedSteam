<script lang="ts">
    import {
        __cancel,
        __options_context_common,
        __options_context_item,
        __options_context_url,
        __options_name,
        __save
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import Modal from "@Core/Modals/Contained/Modal.svelte";
    import {ContextMenuPreset, getContextMenuPreset, type TContextMenuPreset} from "@Core/ContextMenuPresets";

    interface Props {
        item: TContextMenuPreset,
        onsave: (name: string, url: string) => void,
        oncancel: () => void,
    }

    let { item, onsave: onsave_, oncancel }: Props = $props();

    let name = $derived(item.name);
    let url = $derived(item.url);

    let form = $state() as HTMLFormElement;

    function onsave(): void {
        if (!form.reportValidity()) {
            return;
        }
        onsave_(name, url);
    }

    function usePreset(preset: ContextMenuPreset): void {
        const link = getContextMenuPreset(preset);
        if (!link) {
            return;
        }

        name = link.name;
        url = link.url;
    }
</script>


<Modal title={L(__options_context_item)} buttons={{
    primary: L(__save),
    cancel: L(__cancel)
}} onprimary={onsave} {oncancel}>
    <form bind:this={form}>
        <div class="field">
            <div class="title">{L(__options_name)}</div>
            <input type="text" class="inpt" size="30" maxlength="30" placeholder="Name" required bind:value={name}>
        </div>

        <div class="field">
            <div class="title">{L(__options_context_url)}</div>
            <input type="url" class="inpt" placeholder="https://" required bind:value={url}>
            <ul>
                <li>%s</li>
                <li>%keys</li>
            </ul>
        </div>

        <div class="field">
            <div class="title">{L(__options_context_common)}</div>
            <div class="common">
                <button type="button" onclick={() => usePreset(ContextMenuPreset.SteamStore)}>Steam search</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.SteamLucky)}>Steam "I feel lucky"</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.SteamMarket)}>Steam market search</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.ITAD)}>IsThereAnyDeal search</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.SteamDb)}>SteamDb search</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.SteamDbInstant)}>SteamDb instant search</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.ProtonDb)}>ProtonDb search</button>
                <button type="button" onclick={() => usePreset(ContextMenuPreset.SteamKeys)}>Activate Steam keys</button>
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
