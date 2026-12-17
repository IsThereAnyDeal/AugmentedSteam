<script lang="ts">
    import Settings from "@Core/Storage/Settings.svelte";
    import external from "@Content/externalLink";
    import ProfileLinkIcon from "@Icons/ProfileLinkIcon.svelte";
    import type {Snippet} from "svelte";

    interface Props {
        href: string;
        iconUrl?: string;
        children: Snippet;
    }

    let {
        href,
        iconUrl,
        children
    }: Props = $props();

    const iconType: "gray"|"color"|"none" = Settings.show_profile_link_images;
</script>


<div class="profile_count_link">
    <a class="link" {href} {@attach external}>
        {#if iconType !== "none"}
            <ProfileLinkIcon {iconUrl} gray={iconType === "gray"} />
        {/if}
        <span class="count_link_label">{@render children()}</span>
        <span class="profile_count_link_total">&nbsp;</span> <!-- Steam spacing -->
    </a>
</div>


<style>
    .link {
        display: inline-flex;
        align-items: center;
    }
</style>
