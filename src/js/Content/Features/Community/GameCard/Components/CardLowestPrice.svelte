<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {__badge_searchInMarket, __loading, __lowestPrice} from "@Strings/_strings";
    import {onMount} from "svelte";
    import Price from "@Content/Modules/Currency/Price";
    import type {TMarketSearchAsset} from "@Content/Features/Community/GameCard/FCardMarketLinks";

    interface Props {
        appid: number,
        cardName: string,
        foil: boolean,
        assets: Promise<TMarketSearchAsset[]|null>
        onprice: (price: Price) => void
    }

    let {
        appid,
        cardName,
        foil,
        assets,
        onprice
    }: Props = $props();

    let promise: Promise<void> = $state(new Promise(() => {}));

    let price: Price|null = $state(null);
    let uriPath: string|null = $state(null);

    onMount(() => {
        promise = (async () => {
            const assetList = await assets;
            if (assetList) {
                for (const asset of assetList) {
                    if (foil != asset.strHash.includes("Foil")) {
                        continue;
                    }

                    if ([
                        asset.asset_description.market_name,
                        asset.asset_description.market_name.replace(/\s+\(.+\)/, "") // remove suffixes like (Trading Card) or (Foil)
                    ].includes(cardName)) {
                        uriPath = encodeURIComponent(asset.strHash);
                        const parsed = Price.parseFromString(asset.strMinSellSubtotal);
                        if (parsed) {
                            price = parsed
                            onprice(price);
                        }
                    }
                }
            }
        })();
    })
</script>


<span>
    {#await promise}
        {L(__loading)}
    {:then _}
        {#if uriPath}
            <a href="https://steamcommunity.com/market/listings/753/{uriPath}">{L(__lowestPrice)}</a>
            {price?.toString() ?? "N/A"}
        {:else}
            <a href="https://steamcommunity.com/market/search?category_item_class=item_class_5&category_item_class=item_class_2&category_Game=app_{appid}&appid=753&q={cardName}&sort=4&dir=2"
               target="_blank">
            {L(__badge_searchInMarket)}
        </a>
        {/if}
    {/await}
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
</style>