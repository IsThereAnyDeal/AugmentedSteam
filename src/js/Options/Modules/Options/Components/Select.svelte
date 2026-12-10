<script lang="ts">
    interface Props {
        label?: string,
        options: Array<[string, string]>,
        value: string,
        onchange?: (value: string) => void
    }

    let { label, options, value = $bindable(), onchange }: Props = $props();
</script>


<div class="option">
    {#if label}
        <div class="label">{label}</div>
    {/if}

    <select class="inpt" bind:value onchange={() => onchange?.(value)}>
        {#each options as [option, label](option)}
            <option value={option}>{label}</option>
        {/each}
    </select>
</div>


<style>
    .option {
        padding: var(--spacing-2) var(--spacing-3);
    }

    .label {
        font-size: 0.9em;
        padding-bottom: var(--spacing-1);
    }
</style>
