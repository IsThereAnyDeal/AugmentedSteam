<script lang="ts">
    import Sidebar from "@Options/Modules/Sidebar.svelte";
    import LLMOptions from "@Options/Modules/Options/Sections/LLMOptions.svelte";
    import ITADOptions from "@Options/Modules/Options/Sections/ITADOptions.svelte";
    import CommunityOptions from "@Options/Modules/Options/Sections/CommunityOptions.svelte";
    import PriceOptions from "@Options/Modules/Options/Sections/PriceOptions.svelte";
    import AppPageOptions from "@Options/Modules/Options/Sections/AppPageOptions.svelte";
    import StoreOptions from "@Options/Modules/Options/Sections/StoreOptions.svelte";
    import GeneralOptions from "@Options/Modules/Options/Sections/GeneralOptions.svelte";
    import AdvancedOptions from "@Options/Modules/Options/Sections/AdvancedOptions.svelte";

    interface Props {
        observer: IntersectionObserver,
        selected: string
    }

    let {observer, selected}: Props = $props();

    let sidebar = $state() as Sidebar;
</script>


<Sidebar bind:this={sidebar} {selected} />

<div>
    <GeneralOptions {sidebar} {observer} />
    <StoreOptions {sidebar} {observer} />
    <AppPageOptions {sidebar} {observer} />
    <PriceOptions {sidebar} {observer} />
    <CommunityOptions {sidebar} {observer} />
    <ITADOptions {sidebar} {observer} />
    <LLMOptions {sidebar} {observer} />
    <AdvancedOptions {sidebar} {observer} />
</div>
