<script lang="ts">
    import {__contractSlider, __expandSlider} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";

    interface Props {
        expanded: boolean,
        ontoggle: (expand: boolean) => void
    }

    let {
        expanded = $bindable(),
        ontoggle
    }: Props = $props();

    function onclick(): void {
        expanded = !expanded;
        ontoggle(expanded);
    }
</script>


<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class={["es_slider_toggle", "btnv6_blue_hoverfade", "btn_medium", {
    es_expanded: expanded
}]} {onclick}>
    <div data-tooltip-text={L(__expandSlider)} class="es_slider_expand"><i class="es_slider_toggle_icon"></i></div>
    <div data-tooltip-text={L(__contractSlider)} class="es_slider_contract"><i class="es_slider_toggle_icon"></i></div>
</div>

