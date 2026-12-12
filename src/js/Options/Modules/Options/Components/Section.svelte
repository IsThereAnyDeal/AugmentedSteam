<script lang="ts">
    import {onMount, type Snippet} from "svelte";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    interface Props {
        title?: string,
        children?: Snippet,
        sidebar?: Sidebar,
        observer?: IntersectionObserver,
        id?: string
    }

    let { title, children, sidebar, observer, id }: Props = $props();

    let node = $state() as HTMLElement;

    onMount(() => {
        if (id && title && sidebar && observer) {
            sidebar.add(id, title);
            observer?.observe(node);
        }
    });
</script>


<section bind:this={node} {id}>
    {#if title}<h2>{title}</h2>{/if}
    <div>{@render children?.()}</div>
</section>


<style>
    section {
        scroll-margin: var(--spacing-6);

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
