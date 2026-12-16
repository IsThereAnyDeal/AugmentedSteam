<script lang="ts">
    import {slide} from "svelte/transition";
    import type {Snippet} from "svelte";

    interface Props {
        children: Snippet;
    }

    let { children }: Props = $props();
</script>


<div class="box" transition:slide={{axis: "y", duration: 200}}>
    {@render children()}
</div>


<style>
    div {
        margin: var(--spacing-2) 0 var(--spacing-2) var(--spacing-4);
    }
</style>
