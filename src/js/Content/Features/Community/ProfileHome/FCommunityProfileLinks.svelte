<script lang="ts">
    import Settings from "@Core/Storage/Settings.svelte";
    import ProfileLink from "@Content/Modules/Community/ProfileLink.svelte";
    import HTML from "@Core/Html/Html";
    import UrlUtils from "@Core/Utils/UrlUtils";

    interface Props {
        steamId: string,
        language?: string, // Add SteamRepCN link if language is Chinese
        wrap?: boolean
    }

    let { steamId, language, wrap }: Props = $props();
</script>


{#snippet links()}
    {#if (language === "schinese" || language === "tchinese") && Settings.profile_steamrepcn}
        <ProfileLink id="steamrepcn" href="https://steamrepcn.com/profiles/{steamId}">
            {language === "schinese" ? "查看信誉记录" : "確認信譽記錄"}
        </ProfileLink>
    {/if}
    {#if Settings.profile_steamdbcalc}
        <ProfileLink id="steamdbcalc" href="https://steamdb.info/calculator/?player={steamId}">SteamDB</ProfileLink>
    {/if}

    {#if Settings.profile_steamgifts}
        <ProfileLink id="steamgifts" href="https://www.steamgifts.com/go/user/{steamId}">SteamGifts</ProfileLink>
    {/if}

    {#if Settings.profile_steamtrades}
        <ProfileLink id="steamtrades" href="https://www.steamtrades.com/user/{steamId}">SteamTrades</ProfileLink>
    {/if}

    {#if Settings.profile_backpacktf}
        <ProfileLink id="backpacktf" href="https://backpack.tf/profiles/{steamId}">Backpack.tf</ProfileLink>
    {/if}

    {#each Settings.profile_custom_link as customLink}
        {#if customLink.enabled}
            {@const href = UrlUtils.escapeUserUrl(customLink.url, {"ID": steamId})}
            {#if href}
                <ProfileLink
                        id="custom"
                        {href}
                        iconUrl={customLink.icon ? HTML.formatUrl(customLink.icon) : undefined}>
                    {customLink.name}
                </ProfileLink>
            {/if}
        {/if}
    {/each}
{/snippet}


{#if wrap}
    <div class="profile_item_links">{@render links()}</div>
{:else}
    {@render links()}
{/if}
