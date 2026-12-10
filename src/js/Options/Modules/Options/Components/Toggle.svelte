<script lang="ts">
    import ToggleIcon from "../../Icons/ToggleIcon.svelte";
    import type {Snippet} from "svelte";

    interface Props {
        value: boolean,
        ontoggle?: (value: boolean) => void,
        children: Snippet
    }

    let { value = $bindable(), ontoggle, children }: Props = $props();

    function onchange(): void {
        ontoggle?.(value);
    }
</script>


<label>
    <span>
        <input type="checkbox" bind:checked={value} {onchange}>
        <ToggleIcon on={value} />
    </span>

    <span>
        {@render children()}
    </span>
</label>


<style>
    label {
        display: flex;
        padding: var(--spacing-1) var(--spacing-3);
        gap: var(--spacing-2);
        align-items: baseline;
        justify-content: flex-start;
        cursor: pointer;

        &:hover {
            background: linear-gradient(
                to left,
                hsla(from var(--secondary) h s l / 0.4),
                hsla(from var(--accent) h s l / 0.2)
            );
            border-radius: var(--r2);
        }

        &:hover,
        &:hover :global(i) {
            color: var(--text-bright);
        }

        & span:first-child {
            position: relative;
            top: 1px;
        }
    }

    input {
        display: none;
    }
</style>
