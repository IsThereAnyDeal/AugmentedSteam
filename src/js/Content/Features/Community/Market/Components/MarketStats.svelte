<script lang="ts" module>
    const enum EventType {
        Sell = 3,
        Buy = 4
    }
</script>

<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __error,
        __loading,
        __market_earned, __market_inEvents, __market_loadMarketStats, __market_marketTransactions,
        __market_netGain, __market_netSpent, __market_spent,
        __retry,
        __toomanyrequests
    } from "@Strings/_strings";
    import LocalStorage from "@Core/Storage/LocalStorage";
    import Price from "@Content/Modules/Currency/Price";
    import RequestData from "@Content/Modules/Data/RequestData";
    import Errors from "@Core/Errors/Errors";
    import {onMount} from "svelte";
    import LargeSteamButton from "@Content/Steam/LargeSteamButton.svelte";
    import SmallSteamButton from "@Content/Steam/SmallSteamButton.svelte";

    interface TEvent {
        listing: {
            listingid: string,
        },
        purchase: {
            // buy
            paid_amount?: string,
            paid_fee?: string,
            currencyid?: string,
            added_tag?: string
            // sell
            received_amount?: string,
            received_currencyid?: string
        },
        event_type: EventType,
        time_event: number
    }

    interface TMarketHistory {
        data: {
            eResult: number,
            cTotal: number
            rgItems: Array<TEvent>
        }
    }

    interface Props {
        loadOnMount?: boolean;
    }

    let { loadOnMount = false }: Props = $props();

    let promise: Promise<void>|null = $state(null);

    let buyEvents: number = $state(0);
    let buyTotal: number = $state(0);
    let sellEvents: number = $state(0);
    let sellTotal: number = $state(0);

    let latestId: string|null = null;
    let p: number = 0;
    let loaded: number = 0;

    let node = $state() as HTMLElement;

    async function fetchPage(page: number): Promise<TMarketHistory['data']> {
        let offset: number;
        let count: number;
        if (page === 0) {
            offset = 0;
            count = 50;
        } else {
            offset = 50 + (page-1)*25;
            count = 25;
        }

        const data = await RequestData.getJson<TMarketHistory>(`https://steamcommunity.com/market/actions?q=QueryMyHistory&qp=[${offset},${count}]`);
        if (data.data.eResult !== 1) {
            throw new Error();
        }
        return data.data;
    }

    function parsePage(history: TMarketHistory['data'], parseUntilEvent: string|null): boolean {
        for (const event of history.rgItems) {
            const id = event.listing.listingid;

            if (id === parseUntilEvent) {
                return false;
            }

            const type = event.event_type;
            const purchase = event.purchase;

            // TODO handle currency

            if (type === EventType.Buy) {
                buyTotal += Number(purchase.paid_amount!) + Number(purchase.paid_fee!);
                buyEvents += 1;
            } else if (type === EventType.Sell) {
                sellTotal += Number(purchase.received_amount!);
                sellEvents += 1;
            } else {
                // what is this?
            }
        }

        return true;
    }

    async function load(): Promise<void> {
        // @ts-expect-error
        LocalStorage.remove("market_stats2"); // old entry, remove after some time

        const cached = await LocalStorage.get("market_stats3");
        let lastListingid = null;
        if (cached) {
            lastListingid = cached.lastid;
            buyEvents = cached.buyEvents;
            buyTotal = cached.buyTotal;
            sellEvents = cached.sellEvents;
            sellTotal = cached.sellTotal;
        }

        let hasMore: boolean = true;
        try {
            while (hasMore) {
                const history = await fetchPage(p);

                if (p === 0 && history.rgItems.length > 0) {
                    latestId = history.rgItems[0]!.listing.listingid;
                }

                const fullPageParsed = parsePage(history, lastListingid)
                loaded += history.rgItems.length;
                hasMore = loaded < history.cTotal && fullPageParsed;
                p++;
            }

            if (latestId !== null) {
                await LocalStorage.set("market_stats3", {lastid: latestId, buyEvents, buyTotal, sellEvents, sellTotal});
            }
        } catch (e) {
            console.error(e);
            throw e;
        }
    }

    function getPrice(amount: number): Price {
        return new Price(amount/100);
    }

    function onload(): void {
        promise = load();
    }

    onMount(() => {
        if (loadOnMount) {
            promise = load();
        }
    });

    export function isMounted(): boolean {
        return node.isConnected;
    }
</script>


<section bind:this={node}>
    <header>
        {L(__market_marketTransactions)}

        {#if promise}
            {#await promise}
                <div>
                    {L(__loading)}
                    <img src="https://community.cloudflare.steamstatic.com/public/images/login/throbber.gif" alt="Loading">
                </div>
            {:then _}
                <!-- none -->
            {:catch e}
                <div class="error">
                    {L(e instanceof Errors.HTTPError && e.code === 429 ? __toomanyrequests : __error)}

                    <SmallSteamButton onclick={onload}>
                        {L(__retry)}
                    </SmallSteamButton>
                </div>
            {/await}
        {/if}
    </header>

    {#if !promise}
        <div>
            <LargeSteamButton onclick={onload}>{L(__market_loadMarketStats)}</LargeSteamButton>
        </div>
    {:else}
        <ul>
            <li>
                {getPrice(buyTotal)}
                <div>
                    {L(__market_earned)}
                    {#if buyEvents > 0}
                        <span>({L(__market_inEvents, {count: buyEvents})})</span>
                    {/if}
                </div>
            </li>

            <li>
                {getPrice(sellTotal)}

                <div>
                    {L(__market_spent)}
                    {#if sellEvents > 0}
                        <span>({L(__market_inEvents, {count: sellEvents})})</span>
                    {/if}
                </div>
            </li>

            <li class={{
                    profit: buyTotal <= sellTotal,
                    deficit: buyTotal > sellTotal
                }}>
                {#if buyTotal <= sellTotal}+{:else}-{/if}<!--
                -->{getPrice(sellTotal - buyTotal)}
                <div>{L(buyTotal < sellTotal ? __market_netGain : __market_netSpent)}</div>
            </li>
        </ul>
    {/if}
</section>


<style>
    section {
        width: var(--store-page-width);
        box-sizing: border-box;
        background: rgb(from var(--color-dull-1) r g b / 20%);
        padding: var(--spacing-5);
        margin: var(--spacing-3) auto;
    }

    header {
        display: flex;
        justify-content: space-between;
        box-sizing: border-box;
        color: var(--color-text-body-title);
        font-size: var(--text-size-4);
        line-height: var(--line-height-4);
        letter-spacing: var(--letter-spacing-4);
        margin-bottom: var(--spacing-1);

        & div {
            color: var(--color-text-body-body);
        }

        & img {
            height: 1em;
        }
    }

    ul {
        display: flex;
        justify-content: flex-start;
        gap: var(--spacing-8);
        padding: 0;
        margin: 0;
        list-style-type: none;

        & li {
            padding: 0;
            margin: 0;
            font-size: var(--text-size-8);
            line-height: 1.15;

            &.profit {
                color: var(--as-success);
            }
            &.deficit {
                color: var(--as-error);
            }
        }

        & div {
            font-size: var(--text-size-4);
        }
    }
</style>