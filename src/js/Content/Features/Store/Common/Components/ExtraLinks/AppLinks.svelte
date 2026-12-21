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

    const patterns: Record<string, string> = $derived(Object.fromEntries([
        ["ID", data.storeid],
        ["APPID", String(data.appid)],
        ["COMMUNITY-APPID", String(data.communityAppid)],
        ...(data.appName
            ? [
                ["NAME", data.appName],
                ["SLUG-", slugify(data.appName, "-")],
                ["SLUG_", slugify(data.appName, "_")],
                ["slug-", slugify(data.appName, "-").toLocaleLowerCase()],
                ["slug_", slugify(data.appName, "_").toLocaleLowerCase()]
            ]
            : [])
    ]));

    function slugify(value: string, separator: string): string {
        return value.replaceAll(/\W+/g, separator);
    }

    function getUrl(url: string): string|null {
        if (!data.appName && /\[(NAME|SLUG-|SLUG_)]/g.test(url)) {
            return null;
        }
        return UrlUtils.escapeUserUrl(url, patterns);
    }
</script>


{#snippet links()}
    <CommonExtraLinks type="app" gameid={data.appid} />

    {#each Settings.app_custom_link as link}
        {@const href = getUrl(link.url)}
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