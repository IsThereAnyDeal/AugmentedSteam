<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __options_headers_itadPriceInfo,
        __options_lowestprice,
        __options_lowestpriceCoupon,
        __options_lowestpriceOnwishlist,
        __options_price_restorePriceCut,
        __options_regionalPrice,
    } from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte";
    import Section from "./Components/Section.svelte";
    import Toggle from "./Components/Toggle.svelte";
    import RegionSelect from "./Settings/RegionSelect.svelte";
    import StoreList from "./Settings/StoreListSetting.svelte";
    import OverridePriceSetting from "./Settings/OverridePriceSetting.svelte";
    import OptionGroup from "./Components/OptionGroup.svelte";
</script>


<Section>
    <OptionGroup>
        <Toggle bind:value={Settings.restore_price_cut}>{L(__options_price_restorePriceCut)}</Toggle>
    </OptionGroup>
</Section>

<Section title={L(__options_headers_itadPriceInfo)}>
    <OptionGroup>
        <Toggle bind:value={Settings.showlowestprice}>{L(__options_lowestprice)}</Toggle>
        <Toggle bind:value={Settings.showlowestprice_onwishlist}>{L(__options_lowestpriceOnwishlist)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        <Toggle bind:value={Settings.showlowestpricecoupon}>{L(__options_lowestpriceCoupon)}</Toggle>
    </OptionGroup>

    <OptionGroup>
        FIXME
        <!-- <StoreList {settings} /> -->
    </OptionGroup>

    <OptionGroup>
        FIXME
        <!-- <OverridePriceSetting {settings} /> -->
    </OptionGroup>
</Section>

<Section title={L(__options_regionalPrice)}>
    FIXME
    <!-- <RegionSelect {settings} /> -->
</Section>
