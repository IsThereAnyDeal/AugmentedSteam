<script lang="ts">
    import {__loading, __lowest, __noData, __theworderror, __toomanyrequests} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import {fade} from "svelte/transition";

    let visible: boolean = $state(false);
    let anchor = $state() as HTMLElement;
    let promise: Promise<string> = $state(new Promise(() => {}));

    let x: number = $state(0);
    let y: number = $state(0);

    let node = $state() as HTMLElement;

    export function isMounted(): boolean {
        return node.isConnected;
    }

    export function show(anchor_: HTMLElement, promise_: Promise<string>) {
        anchor = anchor_;
        promise = promise_;
        visible = true;

        const rect = anchor.getBoundingClientRect();
        const scrollTop = window.scrollY;

        y = scrollTop + rect.top - 40;
        x = rect.right - 300;
    }

    export function hide() {
        visible = false;
    }
</script>


<div bind:this={node}>
    {#if visible}
        <div class="as-tooltip" style:left="{x}px" style:top="{y}px" transition:fade={{duration: 200}}>
            {#await promise}
                {L(__loading)}
            {:then price}
                {L(__lowest)}:

                {#if price === "error"}
                    {L(__theworderror)}
                {:else if price === "nodata"}
                    {L(__noData)}
                {:else if price === "timeout"}
                    {L(__toomanyrequests)}
                {:else}
                    {price}
                {/if}
            {/await}
        </div>
    {/if}
</div>


<style>
    .as-tooltip {
        position: absolute;
        z-index: 9999;
        font-size: var(--text-size-3);
        background: hsla(from #35373c h s l / 0.8);
        box-shadow: 0 0 5px #171d25;
        border: 1px solid #35363b;
        padding: var(--spacing-2) var(--spacing-3);
        border-radius: 2px;
        backdrop-filter: blur(4px);
        transition: left 200ms, top 200ms;
    }
</style>