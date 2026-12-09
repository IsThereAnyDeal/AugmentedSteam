<script lang="ts">
    import {
        ESortCriteria,
        type SortConfig,
        type SortDirection
    } from "@Content/Features/Community/Workshop/CollectionSort/_types";
    import CaretDownIcon from "@Content/Icons/CaretDownIcon.svelte";
    import CaretUpIcon from "@Content/Icons/CaretUpIcon.svelte";
    import type {Snippet} from "svelte";

    interface Props {
        by: ESortCriteria;
        dir: SortDirection;
        config: SortConfig;
        toggle: (by: ESortCriteria, defaultDir: SortDirection) => void;
        children: Snippet;
    }

    let {
        by,
        dir,
        config,
        toggle,
        children
    }: Props = $props();

    const currentDir: number|null = $derived(config.get(by) ?? null);

    const index: number = $derived.by(() => {
        if (config.has(by)) {
            let i = 1;
            for (const key of config.keys()) {
                if (key === by) {
                    return i;
                }
                i++;
            }
        }
        return 0;
    });
</script>


<button class={{
    active: config.has(by)
}} onclick={() => toggle(by, dir)}>
    {@render children()}
    {#if index > 0}
        <sub>{index}</sub>
    {/if}
    <!--

    -->{#if (currentDir && currentDir < 0) || (!currentDir && dir < 0)}
        <CaretDownIcon />
    {:else}
        <CaretUpIcon />
    {/if}
</button>


<style>
    button {
        background: transparent;
        color: var(--as-accent);
        font-size: 13px;
        cursor: pointer;
        padding: 0;
        margin: 0;
        border: 0;
        outline: 0;

        &:hover {
            color: #a4d7f5;
        }

        &.active {
            color: #fff;
        }

        & :global(i) {
            opacity: 0.2;
        }
        &.active :global(i) {
            opacity: 1;
        }
    }
</style>