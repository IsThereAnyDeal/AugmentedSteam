<script lang="ts">
    import external from "@Content/externalLink";
    import type {Snippet} from "svelte";
    import CustomLinkImg from "@Core/CustomLinkImg.svelte";

    interface Props {
        href: string,
        icon?: string,
        iconUrl?: string|null,
        children: Snippet
    }

    let {
        href,
        icon = "",
        iconUrl = null,
        children
    }: Props = $props();
</script>


<a class={{
    steamdb_ico: icon === "steamdb_ico",
    itad_ico: icon === "itad_ico"
  }} {@attach external} {href}>
    {#if iconUrl}
        <CustomLinkImg src={iconUrl} />
    {:else}
        <i></i>
    {/if}
    {@render children()}
</a>


<style>
    a {
        border-radius: 2px;
        border: none;
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        text-decoration: none;
        color: #67c1f5;
        background: rgba(103, 193, 245, 0.2);
        padding: 1px 16px;
        font-size: 15px;
        line-height: 30px;

        &:hover {
            text-decoration: none;
            color: #fff;
            background: linear-gradient(-60deg, #417a9b 5%, #67c1f5 95%);
        }

        &:hover :global(img) {
            filter: drop-shadow(0 2px 2px black);
        }

        & + :global(a) {
            margin-top: 6px;
        }
    }

    i {
        display: inline-block;
        width: 16px;
        height: 16px;
        background-size: contain;

        .steamdb_ico & {
            background-image: url("extension://img/steamdb_store.png");
        }
        .steamdb_ico:hover & {
            background-image: url("extension://img/steamdb_store_black.png");
        }

        .itad_ico & {
            background-image: url("extension://img/itad_small.png");
        }
        .itad_ico:hover & {
            background-image: url("extension://img/itad_small_black.png");
        }
    }
</style>
