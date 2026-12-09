<script lang="ts">
    import type {Snippet} from "svelte";

    interface Props {
        secondary?: boolean,
        disabled?: boolean,
        href?: string,
        target?: string,
        onclick?: () => void,
        children: Snippet
    }

    let {
        secondary = false,
        disabled = false,
        href,
        target,
        onclick = () => {},
        children
    }: Props = $props();
</script>


{#if href}
    <a {href} {target} class={{secondary, disabled}} {onclick}>{@render children()}</a>
{:else}
    <button class={{secondary, disabled}} {onclick}>{@render children()}</button>
{/if}


<style>
    a,button {
        --text: var(--as-accent);
        --text-hover: white;
        --bg: rgba(103, 193, 245, 0.2);
        --bg-hover: linear-gradient(-60deg, #417a9b 5%, var(--as-accent) 95%);
        border-radius: 2px;
        border: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        text-decoration: none;
        color: var(--text);
        background: var(--bg);
        cursor: pointer;
        font-size: 15px;
        line-height: 30px;
        padding: 0 15px;

        &.secondary {
            --text: #dfe3e6;
            --bg: rgba(50, 54, 63, 95%);
            --bg-hover: linear-gradient(to right, #464d58 5%, #464d58 95%);
        }

        &:not(.disabled):hover {
            text-decoration: none;
            color: var(--text-hover);
            background: var(--bg-hover);
        }

        &.disabled {
            opacity: 0.4;
        }
    }
</style>
