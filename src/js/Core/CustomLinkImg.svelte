<script lang="ts">
    // FIXME move to better place

    import ExtensionResources from "@Core/ExtensionResources";

    interface Props {
        src: string
    }

    let { src: src_ }: Props = $props();

    const src = $derived(src_.startsWith("extension://")
        ? ExtensionResources.getURL(src_.replace("extension://", "")
        ) : src_
    );
</script>


<img {src} alt="" />


<style>
    img {
        display: inline-block;
        width: 16px;
        height: 16px;
    }
</style>