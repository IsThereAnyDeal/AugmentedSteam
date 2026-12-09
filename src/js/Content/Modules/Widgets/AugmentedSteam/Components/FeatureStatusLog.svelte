<script lang="ts">
    import type {FeatureState} from "@Content/Modules/Context/FeatureState.svelte";
    import {slide} from "svelte/transition";

    interface Props {
        feature: FeatureState
    }

    let { feature }: Props = $props();
    let expand: boolean = $state(false);

    // remove duplicates, latest at top
    const log: string[] = $derived.by(() => {
        const result = [];
        let last = "";
        for (const message of feature.log) {
            if (message != last) {
                result.push(message);
            }
            last = message;
        }
        return result.reverse();
    });

    function ontoggle(): void {
        expand = !expand;
    }
</script>


{#if log.length > 0}
    <div>
        {#if log.length === 1}
            {log[0]}
        {:else}
            <button type="button" onclick={ontoggle}>
                <span class="as-index">{log.length}:</span> {log[0]}
            </button>

            {#if expand}
                <ul transition:slide={{axis: "y", duration: 200}}>
                    {#each log.slice(1) as message,i}
                        <li><span class="as-index">{log.length-i-1}:</span> {message}</li>
                    {/each}
                </ul>
            {/if}
        {/if}
    </div>
{/if}



<style>
    div {
        font-size: 12px;
        color: #acb2b8;
    }

    button {
        border: 0;
        outline: 0;
        padding: 0;
        margin: 0;
        text-align: left;
        color: #acb2b8;
        background: transparent;
        display: block;
        width: 100%;
        cursor: pointer;

        &:hover {
            color: white;
        }
    }

    ul {
        font-size: 12px;
        color: #acb2b8;
        list-style-type: none;
        border-top: 1px dashed hsla(from #acb2b8 h s l / 0.6);
        padding: 2px 0 0;
        margin: 2px 0 0;
    }

    .as-index {
        opacity: 0.6;
        font-size: 10px;
    }
</style>
