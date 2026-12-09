<script lang="ts">
    import CInventory, {type MarketInfo} from "@Content/Features/Community/Inventory/CInventory";
    import Settings from "@Core/Storage/Settings.svelte";
    import FOneClickGemsOption from "@Content/Features/Community/Inventory/Components/FOneClickGemsOption.svelte";
    import {onMount} from "svelte";
    import FEquipProfileItems from "@Content/Features/Community/Inventory/Components/FEquipProfileItems.svelte";
    import FQuickSellOptions from "@Content/Features/Community/Inventory/Components/FQuickSellOptions.svelte";
    import "./FInventoryFeatures.css";

    interface Props {
        context: CInventory;
    }

    let { context }: Props = $props();

    let marketInfo: MarketInfo|null = $state(null);
    let showQuickSell: boolean = $state(false);
    let showEquip: boolean = $state(false);
    let show1ClickGoo: boolean = $state(false);

    onMount(() => {
        context.onMarketInfo.subscribe(e => {
            marketInfo = e.data;
            if (!marketInfo) {
                showQuickSell = false;
                showEquip = false;
                show1ClickGoo = false;
            } else {
                const {
                    marketAllowed,
                    walletCurrency,
                    marketable,
                    itemType,
                    appid,
                    assetId,
                    hasGooOption
                } = marketInfo;

                showQuickSell = Settings.quickinv && marketAllowed && marketable && walletCurrency !== 0;

                showEquip = Boolean(assetId) && [
                    "profilebackground",
                    "profilemodifier",
                    "miniprofilebackground",
                    "avatarframe",
                    "animatedavatar",
                    // "keyboardskin"
                ].includes(itemType);

                show1ClickGoo = Boolean(Settings.show1clickgoo && appid && hasGooOption);
            }
        });
    });
</script>


{#key marketInfo}
    {#if marketInfo && (showQuickSell || show1ClickGoo || showEquip)}
        <div class="container">
            {#if showQuickSell}
                <FQuickSellOptions {marketInfo} />
            {/if}

            {#if show1ClickGoo}
                <FOneClickGemsOption
                    appid={marketInfo.appid}
                    assetId={marketInfo.assetId}
                    sessionId={marketInfo.sessionId}
                />
            {/if}

            {#if showEquip && marketInfo.assetId}
                <FEquipProfileItems user={context.user} {marketInfo} />
            {/if}
        </div>
    {/if}
{/key}


<style>
    .container {
        box-sizing: border-box;
        background: radial-gradient(ellipse at center top, #333333, #1e1e1e);
        padding: 15px;
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
</style>