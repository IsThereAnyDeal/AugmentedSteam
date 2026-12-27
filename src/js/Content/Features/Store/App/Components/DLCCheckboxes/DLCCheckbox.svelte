<script lang="ts">
    import {on} from "svelte/events";
    import SubId from "@Content/Modules/GameId/SubId";
    import {selectedDlcs} from "@Content/Features/Store/App/Components/DLCCheckboxes/DLCStores.svelte.js";

    interface Props {
        subid: SubId
    }

    let { subid }: Props = $props();

    function onchange(e: Event & {currentTarget: HTMLInputElement}): void {
        if (e.currentTarget.checked) {
            selectedDlcs.add(subid.number);
        } else {
            selectedDlcs.delete(subid.number);
        }
    }
</script>


<div>
    <!-- Stop clicks here before they reach Steam's row handler or Svelte's delegation root. -->
    <label {@attach label => on(label, "click", event => event.stopPropagation())}>
        <input type="checkbox" checked={selectedDlcs.has(subid.number)} {onchange} />
    </label>
</div>


<style>
    :global(.as-dlc-row) {
        &:hover label,
        & label:has(:checked) {
            left: 0;
            width: 25px;
            opacity: 1;
        }
    }

    div {
        position: absolute;
        top: 0;
        bottom: 0;
        left: -26px;
        width: 26px;
    }

    label {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 26px;
        width: 0;
        box-sizing: border-box;
        border-right: 1px solid transparent;
        border-radius: 2px 0 0 2px;
        background: #313a46;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transition:
                width 200ms ease,
                left 200ms ease,
                opacity 200ms ease;

        &:hover, &:hover:has(:checked) {
            background: #417a9b;
        }
        &:has(:checked) {
            background: #546371;
        }
    }

    input {
        cursor: pointer;
        appearance: none;
        background: #545454;
        padding: 6px;
        border-radius: 4px;
        border: 1px solid #343434;
        outline: none;

        &:checked {
            background: #1a9fff;
        }
    }
</style>
