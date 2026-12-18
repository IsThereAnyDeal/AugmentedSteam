<script lang="ts">
    import ColorPicker from "./ColorPicker.svelte";
    import Toggle from "./Toggle.svelte";
    import type {Snippet} from "svelte";

    interface Props {
        enabled: boolean,
        color: string,
        defaultColor: string,
        onchange: (color: string) => void,
        children: Snippet
    }

    let {
        enabled = $bindable(),
        color,
        defaultColor,
        onchange,
        children
    }: Props = $props();
</script>


<div>
    <ColorPicker value={color} {defaultColor} {onchange} />

    <span class="option">
        <Toggle bind:value={enabled}>{@render children()}</Toggle>
    </span>
</div>


<style>
    div {
        display: flex;
        gap: 5px;
        justify-content: flex-start;
        align-items: center;
    }

    .option {
        flex-grow: 1;
    }
</style>
