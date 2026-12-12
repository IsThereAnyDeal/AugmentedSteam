<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __all,
        __community,
        __discussions,
        __guides,
        __news,
        __options_artwork,
        __options_broadcasts,
        __options_communityDefaultTab,
        __options_confirmdeletecomment,
        __options_friendActivity,
        __options_friendsAndGroups,
        __options_friendsAppendNickname,
        __options_group,
        __options_groupLinks,
        __options_hideannouncementcomments,
        __options_inventory,
        __options_inventoryNavText,
        __options_market,
        __options_marketTotal,
        __options_profile,
        __options_profileLinkImages,
        __options_profileLinkImagesColor,
        __options_profileLinkImagesGray,
        __options_profileLinkImagesNone,
        __options_profileLinks,
        __options_profileShowcaseOwnTwitch,
        __options_profileShowcaseTwitch,
        __options_profileShowcaseTwitchProfileonly,
        __options_profileSteamid,
        __options_removeguideslanguagefilter,
        __options_replacecommunityhublinks,
        __options_screenshots,
        __options_show1clickgoo,
        __options_showallstats,
        __options_followedGamesInfo,
        __options_showCustomThemes,
        __options_showlowestmarketprice,
        __options_showWishlistCount,
        __options_showWishlistLink,
        __options_steamcardexchange,
        __options_videos,
        __options_wlbuttoncommunityapp,
        __reviews,
        __workshop_workshop,
    } from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte.js";
    import OptionGroup from "../Components/OptionGroup.svelte";
    import Section from "../Components/Section.svelte";
    import Toggle from "../Components/Toggle.svelte";
    import CustomLinks from "../Settings/CustomLinks.svelte";
    import Select from "../Components/Select.svelte";
    import HideSpamCommentsSettings from "../Settings/HideSpamCommentsSettings.svelte";
    import SubOptions from "../Components/SubOptions.svelte";
    import QuickSellSettings from "../Settings/QuickSellSettings.svelte";
    import ProfileLink from "@Options/Modules/Options/Components/ProfileLink.svelte";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    interface Props {
        sidebar: Sidebar,
        observer: IntersectionObserver
    }

    let { sidebar, observer }: Props = $props();
</script>


<Section id="community" title={L(__community)} {sidebar} {observer}>
    <OptionGroup>
        <Select bind:value={Settings.community_default_tab} label={L(__options_communityDefaultTab)} options={[
            ["", L(__all)],
            ["discussions", L(__discussions)],
            ["screenshots", L(__options_screenshots)],
            ["images", L(__options_artwork)],
            ["broadcasts", L(__options_broadcasts)],
            ["videos", L(__options_videos)],
            ["workshop", L(__workshop_workshop)],
            ["allnews", L(__news)],
            ["guides", L(__guides)],
            ["reviews", L(__reviews)],
        ]} />
    </OptionGroup>

    <OptionGroup>
        <Select bind:value={Settings.show_profile_link_images} label={L(__options_profileLinkImages)} options={[
            ["gray", L(__options_profileLinkImagesGray)],
            ["color", L(__options_profileLinkImagesColor)],
            ["none", L(__options_profileLinkImagesNone)]
        ]} />
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.showallstats}>{L(__options_showallstats)}</Toggle>
        <Toggle bind:value={Settings.followed_games_info}>{L(__options_followedGamesInfo)}</Toggle>
        <Toggle bind:value={Settings.steamcardexchange}>{L(__options_steamcardexchange)}</Toggle>
        <Toggle bind:value={Settings.wlbuttoncommunityapp}>{L(__options_wlbuttoncommunityapp)}</Toggle>
        <Toggle bind:value={Settings.confirmdeletecomment}>{L(__options_confirmdeletecomment)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.removeguideslanguagefilter}>{L(__options_removeguideslanguagefilter)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <HideSpamCommentsSettings />
    </OptionGroup>

    <h3>{L(__options_market)}</h3>
    <Toggle bind:value={Settings.showmarkettotal}>{L(__options_marketTotal)}</Toggle>
    <Toggle bind:value={Settings.showlowestmarketprice}>{L(__options_showlowestmarketprice)}</Toggle>

    <h3>{L(__options_inventory)}</h3>
    <OptionGroup>
        <Toggle bind:value={Settings.showinvnav}>{L(__options_inventoryNavText)}</Toggle>
        <QuickSellSettings />
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.show1clickgoo}>{L(__options_show1clickgoo)}</Toggle>
    </OptionGroup>

    <h3>{L(__options_profile)}</h3>
    <OptionGroup>
        <Toggle bind:value={Settings.show_custom_themes}>{L(__options_showCustomThemes)}</Toggle>
        <Toggle bind:value={Settings.show_wishlist_link}>{L(__options_showWishlistLink)}</Toggle>
        {#if Settings.show_wishlist_link}
            <SubOptions>
                <Toggle bind:value={Settings.show_wishlist_count}>{L(__options_showWishlistCount)}</Toggle>
            </SubOptions>
        {/if}
        <Toggle bind:value={Settings.profile_steamid}>{L(__options_profileSteamid)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.profile_showcase_twitch}>{L(__options_profileShowcaseTwitch)}</Toggle>
        {#if Settings.profile_showcase_twitch}
            <SubOptions>
                <Toggle bind:value={Settings.profile_showcase_own_twitch}>{L(__options_profileShowcaseOwnTwitch)}</Toggle>
                <Toggle bind:value={Settings.profile_showcase_twitch_profileonly}>{L(__options_profileShowcaseTwitchProfileonly)}</Toggle>
            </SubOptions>
        {/if}
    </OptionGroup>

    <OptionGroup>
        <h3>{L(__options_profileLinks)}</h3>
        {#if Settings.language === "schinese" || Settings.language === "tchinese"}
            <Toggle bind:value={Settings.profile_steamrepcn}>
                <ProfileLink id="steamrepcn" type={Settings.show_profile_link_images}>SteamrepCN</ProfileLink>
            </Toggle>
        {/if}
        <Toggle bind:value={Settings.profile_steamdbcalc}>
            <ProfileLink id="steamdbcalc" type={Settings.show_profile_link_images}>SteamDB</ProfileLink>
        </Toggle>
        <Toggle bind:value={Settings.profile_steamgifts}>
            <ProfileLink id="steamgifts" type={Settings.show_profile_link_images}>SteamGifts</ProfileLink>
        </Toggle>
        <Toggle bind:value={Settings.profile_steamtrades}>
            <ProfileLink id="steamtrades" type={Settings.show_profile_link_images}>SteamTrades</ProfileLink>
        </Toggle>
        <Toggle bind:value={Settings.profile_backpacktf}>
            <ProfileLink id="backpacktf" type={Settings.show_profile_link_images}>Backpack.tf</ProfileLink>
        </Toggle>
    </OptionGroup>

    <OptionGroup>
        <CustomLinks type="profile" />
    </OptionGroup>

    <h3>{L(__options_group)}</h3>
    <h3>{L(__options_groupLinks)}</h3>
    <Toggle bind:value={Settings.group_steamgifts}>
        <ProfileLink id="steamgifts" type={Settings.show_profile_link_images}>SteamGifts</ProfileLink>
    </Toggle>

    <h3>{L(__options_friendsAndGroups)}</h3>
    <Toggle bind:value={Settings.friends_append_nickname}>{L(__options_friendsAppendNickname)}</Toggle>

    <h3>{L(__options_friendActivity)}</h3>
    <Toggle bind:value={Settings.replacecommunityhublinks}>{L(__options_replacecommunityhublinks)}</Toggle>
    <Toggle value={Settings.hideannouncementcomments ?? false}
            ontoggle={(value) => Settings.hideannouncementcomments = value}>{L(__options_hideannouncementcomments)}</Toggle>
</Section>
