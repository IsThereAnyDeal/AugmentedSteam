<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {DateTime} from "luxon";
    import {
        __coll_comingSoon,
        __coll_demo,
        __coll_free,
        __coll_release,
        __coll_reviewsSummary,
        __earlyAccess,
    } from "@Strings/_strings";
    import type {TFollowedGameInfo} from "./FFollowedGamesInfo";

    let {info, locale}: {info: TFollowedGameInfo, locale: string} = $props();

    let node = $state() as HTMLElement;

    export function isConnected(): boolean {
        return node.isConnected;
    }

    // Format the release date with the precision Steam shows (full date, month, quarter or year).
    // Returns null when there's no date to show, e.g. "Coming soon" or "To be announced"
    function releaseDate(release: NonNullable<TFollowedGameInfo["release"]>): string|null {
        if (!release.date) {
            return null;
        }

        const date = DateTime.fromSeconds(release.date).setLocale(locale);
        switch (release.display) {
            case "date_full":
                return date.toLocaleString(DateTime.DATE_MED);
            case "date_month":
                return date.toLocaleString({month: "long", year: "numeric"});
            case "date_quarter":
                return `Q${date.quarter} ${date.year}`;
            case "date_year":
                return String(date.year);
            default:
                return null;
        }
    }

    function reviewClass(score: number): string {
        if (score >= 7) { return "positive"; }
        if (score >= 5) { return "mixed"; }
        return "negative";
    }
</script>


<!-- Row is a role=button with its own click handler; don't let our clicks reach it -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="as-followed-info" bind:this={node} onclick={e => e.stopPropagation()}>
    {#if info.released}
        {#if info.price}
            <span class="price">
                {#if info.discount}
                    <span class="discount">-{info.discount}%</span>
                    {#if info.originalPrice}<s>{info.originalPrice}</s>{/if}
                {/if}
                {info.price}
            </span>
        {:else if info.free}
            <span class="price">{L(__coll_free)}</span>
        {/if}

        {#if info.reviews}
            <span class="reviews">
                <span class={reviewClass(info.reviews.score)}>{info.reviews.label}</span>
                ({L(__coll_reviewsSummary, {
                    percent: info.reviews.percent,
                    count: info.reviews.count.toLocaleString()
                })})
            </span>
        {/if}
    {:else if info.release}
        {@const date = releaseDate(info.release)}
        <span class="release">
            {date ? L(__coll_release, {date}) : (info.release.message || L(__coll_comingSoon))}
        </span>
    {/if}

    {#if info.earlyAccess}
        <span class="tag">{L(__earlyAccess)}</span>
    {/if}

    {#if info.demoAppid}
        <a class="tag" href="https://store.steampowered.com/app/{info.demoAppid}">{L(__coll_demo)}</a>
    {/if}
</div>


<style>
    .as-followed-info {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 12px;
        margin-top: 0;
        font-size: 13px;
        line-height: 1.3;
        color: #8f98a0;
        cursor: default;
    }
    .price {
        color: #beee11;
    }
    .discount {
        background: #4c6b22;
        color: #beee11;
        padding: 0 4px;
        margin-right: 4px;
    }
    s {
        color: #738895;
        margin-right: 4px;
    }
    .positive { color: #66c0f4; }
    .mixed { color: #b9a074; }
    .negative { color: #a34c25; }
    .release {
        color: #c6d4df;
    }
    .tag {
        padding: 0 6px;
        border-radius: 2px;
        background: rgba(103, 193, 245, 0.2);
        color: #67c1f5;
        text-decoration: none;
        font-size: 12px;
    }
    a.tag:hover {
        background: #67c1f5;
        color: #fff;
    }
</style>
