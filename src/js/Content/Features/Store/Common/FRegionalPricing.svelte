<script lang="ts">
    import Settings from "@Core/Storage/Settings.svelte";
    import Price from "@Content/Modules/Currency/Price";
    import CurrencyManager from "@Content/Modules/Currency/CurrencyManager";
    import {L} from "@Core/Localization/Localization";
    import {__regionUnavailable} from "@Strings/_strings";
    import FlagIcon from "@Icons/FlagIcon.svelte";
    import type UserInterface from "@Content/Modules/User/UserInterface";
    import type {StoreItem_PurchaseOption} from "@Protobufs/Compiled/proto.bundle";
    import {onMount} from "svelte";
    import SteamCurrencyMap from "@Content/Modules/Currency/SteamCurrencyMap";

    interface Props {
        user: UserInterface;
        countries: string[];
        prices: Map<string, StoreItem_PurchaseOption.$Properties>;
        priceNode?: Element|null;
        embedded?: boolean;
    }

    let {
        user,
        countries,
        prices,
        priceNode = null,
        embedded = false
    }: Props = $props();

    const mode = $derived(embedded ? "embedded" : Settings.showregionalprice);

    const errors = new Set();

    let priceLocal: Price|null = $derived.by(() => {
        try {
            const apiPrice = prices.get(user.storeCountry.toLowerCase())!;
            const currency = SteamCurrencyMap[user.storeCountry.toUpperCase()] ?? "USD";
            if (apiPrice.finalPriceInCents) {
                return (new Price(Number(apiPrice.finalPriceInCents) / 100, currency))
                    .inCurrency(CurrencyManager.customCurrency);
            }
        } catch (e) {
            handleError(e);
        }
        return null;
    });

    function getPriceUser(priceRegion: Price, country: string): Price|null {
        try {
            return priceRegion.inCurrency(CurrencyManager.customCurrency);
        } catch (err) {
            handleError(err, country);
            return null;
        }
    }

    function handleError(e: any, country?: string): void {
        const message = country
            ? `Can't show converted price and relative price differences for country code ${country.toUpperCase()}`
            : "Can't show relative price differences to any other currencies";

        if (!errors.has(message)) {
            errors.add(message);

            console.group("Regional pricing");
            console.warn(message);
            console.error(e);
            console.groupEnd();
        }
    }

    let container  = $state() as HTMLElement;

    onMount(() => {
        if (mode === "mouse") {
            priceNode!.classList.add("es_regional_onmouse");

            if (!Settings.regional_hideworld) {
                priceNode!.classList.add("es_regional_icon");
            }

            priceNode!.addEventListener("mouseenter", () => {
                const rects = priceNode!.getBoundingClientRect();
                container.style.display = "block";
                container.style.top = `${rects.top + window.scrollY - 5}px`;
                container.style.left = `${rects.left - container.getBoundingClientRect().width}px`;
            });

            priceNode!.addEventListener("mouseleave", () => {
                container.style.display = "none";
            });
        }
    });
</script>


<div class={["regional", {
     always: mode === "always",
     onmouse: mode === "mouse",
     embedded: mode === "embedded"
}]} bind:this={container}>
    {#if mode === "mouse"}
        <div class="regional_arrow"></div>
    {/if}
    {#each countries as country}
        {@const apiPrice = prices.get(country)}
        <div class="regprice">
            <FlagIcon {country} />
            {#if apiPrice}
                {@const regionCurrency = SteamCurrencyMap[country.toUpperCase()] ?? "USD"}
                {@const priceRegion = new Price(Number(apiPrice.finalPriceInCents) / 100, regionCurrency)}
                {@const priceUser = getPriceUser(priceRegion, country)}
                {apiPrice.formattedFinalPrice}

                {#if priceLocal && priceUser}
                    {@const percentage = Number((((priceUser.value / priceLocal.value) * 100) - 100).toFixed(2))}
                    <span class="converted">{priceUser.toString()}</span>
                    <span class={["perc", {
                        higher: percentage > 0,
                        lower: percentage < 0,
                        equal: percentage === 0
                    }]}>{Math.abs(percentage)}%</span>
                {/if}
            {:else}
                <span class="none">{L(__regionUnavailable)}</span>
            {/if}
        </div>
    {/each}
</div>


<style>
    /**
     * Styles for parent container
     */
    :global(.as_regional_prices .game_purchase_action),
    :global(.as_regional_prices .discount_block.game_purchase_discount) {
        overflow: visible !important;
    }
    :global(.es_regional_onmouse) {
        cursor: help;
    }

    :global(.as_regional_always::after) {
        content: "";
        display: block;
        clear: both;
    }

    :global(.es_regional_icon) {
        padding-left: 23px !important;
        background-image: url("extension://img/flags/world.png") !important;
        background-repeat: no-repeat !important;
        background-position: 8px 8px !important;
    }
    :global(.es_regional_icon.price) {
        padding-left: 30px !important;
    }


    /**
     * Local styles
     */
    .regional {
        background: linear-gradient(120deg, #2c3c4a 5%, #42515f 100%);
        padding: 7px 8px;
        text-align: left;
        border-radius: 4px;

        &.always {
            display: block;
            position: relative;
            float: right;
            margin-top: auto;
            margin-top: 5px;
        }

        &.embedded {
            background: none;
            padding: 0;
        }

        &.onmouse {
            /**
             * Raise the popup's z-index so it shows on top of subsequent purchase containers.
             * Set to higher than 500 (see #1969)
             */
            z-index: 1000;
            display: none;
            position: absolute;
            pointer-events: none;
            height: min-content;
            box-shadow: 2px 2px 15px rgba(0,0,0,0.4);
            border: 1px solid #16202d;
        }
    }

    .regional_arrow {
        border-top: 9px solid transparent;
        border-bottom: 9px solid transparent;
        border-left: 8px solid #3c4b59;
        position: absolute;
        top: 12px;
        right: -8px;
        width: 0;
        height: 0;
    }

    .regprice {
        display: flex;
        align-items: baseline;
        font-size: 14px;
        white-space: nowrap;
        gap: 5px;
    }

    .converted {
        font-size: 12px;
        text-align: right;
        flex-grow: 1;
        min-width: 60px;
    }

    .perc {
        font-size: 12px;
        width: 60px;
        text-align: right;

        &::after {
            content: "";
            width: 0;
            height: 0;
            margin-left: 4px;
            margin-bottom: 2px;
            position: relative;
            display: inline-block;
            border-color: transparent;
            border-style: solid;
        }

        &.higher {
            color: #ff1717;

            &::after {
                border-width: 0 5px 5px 5px;
                border-bottom-color: #ff1717;
            }
        }

        &.equal {
            color: #e5e500;

            &::after {
                width: 6px;
                content: "=";
            }
        }

        &.lower {
            color: #60ad0a;

            &::after {
                border-width: 5px 5px 0 5px;
                border-top-color: #60ad0a;
            }
        }
    }

    .none {
        font-size: 12px;
    }
</style>
