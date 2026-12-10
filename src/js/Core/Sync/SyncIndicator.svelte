<script lang="ts">
    import ESyncStatus from "@Core/Sync/ESyncStatus";

    interface Props {
        status?: ESyncStatus;
    }

    let { status = ESyncStatus.OK }: Props = $props();
</script>


<span class={{
    loading: status === ESyncStatus.Loading,
    error: status === ESyncStatus.Error
}}></span>


<style>
    span {
        display: inline-block;
        vertical-align: middle;
        align-self: center;
        border: 3px solid var(--as-success, var(--color-success));
        border-radius: 50%;

        &.error {
            border-color: var(--as-error, var(--color-error));
        }
        &.loading {
            border-color: var(--as-accent, var(--highlight-color));
            animation: pulse 600ms alternate infinite;
        }
    }

    @keyframes pulse {
        0% { opacity: 0; }
        100% { opacity: 1; }
    }
</style>