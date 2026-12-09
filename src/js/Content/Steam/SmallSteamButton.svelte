<script lang="ts">
    import type {Snippet} from "svelte";

    interface Props {
        onclick: () => void,
        children: Snippet
    }

    let { onclick, children }: Props = $props();
</script>


<button {onclick}>
    {@render children()}
</button>


<style>
    button {
        border-radius: 2px;
        padding: 2px 4px;
        border: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        text-decoration: none !important;
        color: var(--as-accent) !important;
        background: hsla(from var(--as-accent) h s l / 0.2);
        cursor: pointer;

        &:hover {
            text-decoration: none !important;
            color: #fff !important;
            background: #417a9b;
            background: -webkit-linear-gradient( 150deg, #417a9b 5%,var(--as-accent) 95%);
            background: linear-gradient( -60deg, #417a9b 5%, var(--as-accent) 95%);
        }
    }
</style>
