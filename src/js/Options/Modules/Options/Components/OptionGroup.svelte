<script lang="ts">
    import type {Snippet} from "svelte";

    interface Props {
        children: Snippet;
    }

    let { children }: Props = $props();
</script>


<div class="group">
    {@render children()}
</div>


<style>
    .group {
        padding: var(--spacing-2) var(--spacing-0);

        & + :global(.group) {
            border-top: 1px dashed hsla(from var(--secondary) h s l / 0.5);
        }
    }
</style>
