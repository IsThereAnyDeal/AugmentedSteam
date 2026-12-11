<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {__error, __loadCardPrice, __loading, __lowestPrice, __retry, __toomanyrequests} from "@Strings/_strings";
    import RequestData from "@Content/Modules/Data/RequestData";
    import {onMount} from "svelte";
    import SessionCacheApiFacade from "@Content/Facades/SessionCacheApiFacade";
    import Errors from "@Core/Errors/Errors";
    import Price from "@Content/Modules/Currency/Price";
    import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";

    interface TCacheData {
        price: string,
        url: string
    }
    const CachePrefix = "market:card";
    const CardSuffixes = [
        ["", " (Foil)"],
        [" (Trading Card)", " (Foil Trading Card)"]
    ] as const;

    interface Props {
        appid: number;
        cardName: string;
        foil: boolean;
        onprice: (price: Price) => void;
    }

    let {
        appid,
        cardName,
        foil,
        onprice
    }: Props = $props();

    // svelte-ignore state_referenced_locally
    const marketHashName = `${appid}-${cardName}`;

    // svelte-ignore state_referenced_locally
    const cacheName = marketHashName + (foil ? "-foil" : "");

    // svelte-ignore state_referenced_locally
    let uriPath: string = $state(`${appid}-${encodeURIComponent(cardName)}`);
    let promise: Promise<Price|null>|null = $state(null);

    async function loadFromCache(): Promise<Price|null> {
        const cached = await SessionCacheApiFacade.get<TCacheData|null>(CachePrefix, cacheName);
        if (cached) {
            uriPath = cached.url;

            if (cached.price) {
                const price = Price.parseFromString(cached.price);
                if (price) {
                    onprice(price);
                    return price;
                }
            }
        }
        return null;
    }

    async function fetchCardPrices(marketHashName: string): Promise<Price|null> {
        let orderbook;
        try {
            orderbook = await RequestData.getJson<{
                data: {
                    success: boolean,
                    data: {
                        amtMinSellOrder: number,
                        eCurrency: number
                    }
                }
            }>(`https://steamcommunity.com/market/orderbook?q=Load&qp=${encodeURIComponent(JSON.stringify([753, marketHashName]))}`);
        } catch(e) {
            console.error(e);
            throw e;
        }

        const success = orderbook.data.success ?? false;
        if (!success) {
            return null;
        }

        const amtMinSellOrder = orderbook.data.data.amtMinSellOrder ?? null;
        const eCurrency = orderbook.data.data.eCurrency;

        if (!amtMinSellOrder || !eCurrency) {
            return null;
        }

        const price = Number(amtMinSellOrder*0.01);
        const currencyCode = CurrencyManager.currencyIdToCode(eCurrency);
        return new Price(price, currencyCode);
    }

    async function loadMarketCardPrice(): Promise<Price|null> {
        let price: Price|null = null;
        let fetched = false;
        for (const [sb, sf] of CardSuffixes) {
            const suffix = foil ? sf : sb;
            try {
                price = await fetchCardPrices(marketHashName + suffix);
                if (price) {
                    fetched = true;
                    uriPath += suffix;
                    break;
                }
            } catch (e) {
                console.error(e);
            }
        }

        // Apply default suffix
        if (!fetched) {
            uriPath += CardSuffixes[0][foil ? 1 : 0];
        }

        if (price) {
            await SessionCacheApiFacade.set(CachePrefix, cacheName, {
                url: uriPath,
                price: price.toString()
            });
        }

        return price;
    }

    function load(): void {
        promise = (async () => {
            const price = await loadMarketCardPrice();
            if (price) {
                onprice(price);
            }
            return price;
        })();
    }

    onMount(() => {
        loadFromCache().then(price => {
            if (price) {
                promise = Promise.resolve(price);
            }
        });
    })
</script>


<span>
    {#if !promise}
        <button type="button" onclick={load}>
            {L(__loadCardPrice)}
        </button>
    {:else}
        {#await promise}
            {L(__loading)}
        {:then price}
            <a href="https://steamcommunity.com/market/listings/753/{uriPath}">{L(__lowestPrice)}</a>
            {price?.toString() ?? "N/A"}
        {:catch e}
            <button type="button" onclick={load}>
                {#if e instanceof Errors.HTTPError && e.code === 429}
                    {L(__toomanyrequests)}
                {:else}
                    {L(__error)}
                {/if}
                ({L(__retry)})
            </button>
        {/await}
    {/if}
</span>


<style>
    span {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        font-size: 12px;
    }

    a {
        padding: 0 2px;
        margin-top: 2px;

        &:hover {
            text-decoration: underline;
        }
    }

    button {
        display: inline;
        text-align: right;
        background: transparent;
        border: 0;
        outline: 0;
        color: white;
        cursor: pointer;

        &:hover {
            text-decoration: underline;
        }
    }
</style>