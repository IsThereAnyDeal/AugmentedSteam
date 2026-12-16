<script lang="ts">
    import CustomLinkImg from "@Core/CustomLinkImg.svelte";

    interface Props {
        gray?: boolean;
        iconUrl?: string;
    }

    let { gray = false, iconUrl }: Props = $props();
</script>

<span class={{"as-gray": gray}}>
    {#if iconUrl}
        <CustomLinkImg src={iconUrl} />
    {:else}
        <i></i>
    {/if}
</span>

<style>
    span {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        margin: 0 5px 0 0;
        border-radius: 2px;

        &.as-gray {
            filter: grayscale(100%);
        }
    }
</style>
