<script lang="ts">
    import {slide} from "svelte/transition";
    import type {Snippet} from "svelte";

    interface Props {
        children: Snippet;
    }

    let { children }: Props = $props();
</script>


<div transition:slide={{axis: "y", duration: 200}}>
    {@render children()}
</div>


<style>
    div {
        margin: 10px 0 10px 40px;
    }
</style>
