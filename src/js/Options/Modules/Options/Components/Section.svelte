<script lang="ts">
    import type {Snippet} from "svelte";

    interface Props {
        title?: string;
        children?: Snippet;
    }

    let { title, children }: Props = $props();
</script>


<section>
    {#if title}<h2>{title}</h2>{/if}
    <div>{@render children?.()}</div>
</section>


<style>
    section {
        & + :global(section) {
            margin-top: var(--spacing-8);
        }
    }

    h2 {
        margin: var(--spacing-2);
    }

    div {
        border-radius: var(--r2);
        padding: var(--spacing-5);
        background-color: hsla(from var(--secondary) h s l / 0.04);
    }
</style>
