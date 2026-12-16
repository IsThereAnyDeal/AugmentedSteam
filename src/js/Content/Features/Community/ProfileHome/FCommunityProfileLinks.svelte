<script lang="ts">
    import Settings from "@Core/Storage/Settings.svelte";
    import ProfileLink from "@Content/Modules/Community/ProfileLink.svelte";
    import UrlUtils from "@Core/Utils/UrlUtils";

    interface Props {
        steamId: string,
        wrap?: boolean
    }

    let { steamId, wrap }: Props = $props();
</script>


{#snippet links()}
    {#each Settings.profile_custom_link as customLink}
        {@const href = UrlUtils.escapeUserUrl(customLink.url, {USER_ID: steamId})}
        {#if href}
            <ProfileLink {href} iconUrl={customLink.icon}>{customLink.name}</ProfileLink>
        {/if}
    {/each}
{/snippet}


{#if wrap}
    <div class="profile_item_links">{@render links()}</div>
{:else}
    {@render links()}
{/if}
