<script lang="ts">
    import {__close, __copied, __steamidOfUser} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import ExtensionResources from "@Core/ExtensionResources";
    import Clipboard from "@Content/Modules/Clipboard";
    import Modal from "@Core/Modals/Contained/Modal.svelte";

    interface Props {
        ids: Array<string|null>,
        personaName: string,
        onclose: () => void
    }

    let { ids, personaName, onclose }: Props = $props();

    const imgUrl = ExtensionResources.getURL("img/clippy.svg");

    let copied: string = $state("");

    async function copySteamId(id: string) {
        const result = await Clipboard.set(id);
        if (!result) { return; }

        copied = id;

        setTimeout(() => {
            if (copied === id) {
                copied = "";
            }
        }, 600);
    }
</script>


<Modal title={L(__steamidOfUser).replace("__user__", personaName)}
       buttons={{cancel: __close}}
       showClose
       oncancel={onclose}
>
    <ul>
    {#each ids as id}
        {#if id}
            <li>
                <button type="button" class={{
                    "is-copied": copied === id
                }} onclick={() => copySteamId(id)}>
                    <span>
                        <img src={imgUrl} alt="Copy icon">
                        <span class="as-copy-id">{id}</span>
                    </span>
                    <span class="as-copied">{L(__copied)}</span>
                </button>
            </li>
        {/if}
    {/each}
    </ul>
</Modal>


<style>
    ul {
        list-style-type: none;
        margin: 0;
        padding: 0;
    }

    button {
        background: none;
        border: 0;
        outline: 0;
        color: inherit;
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        font-size: 16px;
        cursor: pointer;
        width: 100%;
        transition: color 200ms;
        line-height: 2;

        &:hover {
            color: white;
        }

        &:hover .as-copy-id {
            text-decoration: underline;
        }
    }

    img {
        filter: invert(55%);
        height: 1.5em;
        opacity: 0.2;
        position: relative;
        top: 4px;

        button:hover & {
            opacity: 1;
        }
    }

    .as-copied {
        opacity: 0;
        transition: opacity 200ms;
        margin-left: 20px;
        color: #999;
        font-size: 0.95em;

        .is-copied & {
            opacity: 1;
            transition: opacity 200ms;
        }
    }
</style>
