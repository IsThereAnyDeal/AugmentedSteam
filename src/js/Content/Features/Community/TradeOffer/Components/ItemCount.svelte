<script lang="ts">
    import ASEventHandler, {type ASEvent} from "@Content/Modules/Events/ASEventHandler";
    import {onMount} from "svelte";
    import {__tradeoffer_numItem, __tradeoffer_numItems} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import {fade} from "svelte/transition";

    type EventData = {your: number, their: number};

    interface Props {
        mine: boolean,
        onupdate: ASEventHandler<EventData>
    }

    let { mine, onupdate }: Props = $props();

    let count: number = $state(0);
    let other: number = $state(0);

    onMount(() => {
        onupdate.subscribe((e: ASEvent<EventData>) => {
            const {your, their} = e.data;
            count = mine ? your : their;
            other = mine ? their : your;
        });
    });
</script>

{#if count > 0}
    <div class={["trade_item_box", {
        "as-same": count === other,
        "as-higher": count > other,
        "as-lower": count < other
    }]} transition:fade={{duration: 200}}>
        {L(count === 1 ? __tradeoffer_numItem : __tradeoffer_numItems, {num: count})}
    </div>
{/if}


<style>
    div {
        padding: 6px 12px;
        transition: color 200ms;
        color: var(--color);
        background: linear-gradient(110deg, transparent, hsla(from var(--color) h s l / 0.15));

        &.as-higher {
            --color: var(--as-success);
        }
        &.as-same {
            --color: var(--as-mid);
        }
        &.as-lower {
            --color: var(--as-error);
        }
    }
</style>