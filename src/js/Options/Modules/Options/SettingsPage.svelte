<script lang="ts">
    import Sidebar from "@Options/Modules/Sidebar.svelte";
    import LLMOptions from "@Options/Modules/Options/Sections/LLMOptions.svelte";
    import ITADOptions from "@Options/Modules/Options/Sections/ITADOptions.svelte";
    import CommunityOptions from "@Options/Modules/Options/Sections/CommunityOptions.svelte";
    import PriceOptions from "@Options/Modules/Options/Sections/PriceOptions.svelte";
    import AppPageOptions from "@Options/Modules/Options/Sections/AppPageOptions.svelte";
    import StoreOptions from "@Options/Modules/Options/Sections/StoreOptions.svelte";
    import GeneralOptions from "@Options/Modules/Options/Sections/GeneralOptions.svelte";
    import {
        __community,
        __options_ai_title,
        __options_apppage,
        __options_general,
        __price,
        __store
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";

    interface Props {
        observer: IntersectionObserver,
        selected: string
    }

    let {observer, selected}: Props = $props();
</script>

<div>
    <GeneralOptions {observer} id="general" />
    <StoreOptions {observer} id="store" />
    <AppPageOptions {observer} id="app" />
    <PriceOptions {observer} id="price" />
    <CommunityOptions {observer} id="community" />
    <ITADOptions {observer} id="itad" />
    <LLMOptions {observer} id="llm" />
</div>

<Sidebar {selected} setup={[
    ["general", L(__options_general)],
    ["store", L(__store)],
    ["app", L(__options_apppage)],
    ["price", L(__price)],
    ["community", L(__community)],
    ["itad", "IsThereAnyDeal"],
    ["llm", L(__options_ai_title)]
]} />