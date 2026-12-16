<script lang="ts">
    import HTML from "@Core/Html/Html";
    import Settings from "@Core/Storage/Settings.svelte";
    import ExtraLink from "@Content/Features/Store/Common/Components/ExtraLinks/ExtraLink.svelte";
    import CommonExtraLinks from "@Content/Features/Common/CommonExtraLinks.svelte";
    import UrlUtils from "@Core/Utils/UrlUtils";
    import SidebarBox from "@Content/Features/Store/App/Components/SidebarBox.svelte";

    interface Props {
        data: {
            storeid: string,
            appid: number,
            communityAppid: number,
            appName?: string
        },
        appPage?: boolean,
    }

    let {
        data,
        appPage = false
    }: Props = $props();
</script>


{#snippet links()}
    <CommonExtraLinks type="app" gameid={data.appid} />

    {#each Settings.app_custom_link as link}
        {@const href = UrlUtils.escapeUserUrl(link.url, data)}
        {#if href}
            <ExtraLink {href} iconUrl={link.icon ? HTML.formatUrl(link.icon) : null}>
                {link.name}
            </ExtraLink>
        {/if}
    {/each}
{/snippet}

{#if appPage}
    <SidebarBox>{@render links()}</SidebarBox>
{:else}
    <div>{@render links()}</div>
{/if}


<style>
    div { /* on error page */
        margin-top: 16px;
    }
</style>