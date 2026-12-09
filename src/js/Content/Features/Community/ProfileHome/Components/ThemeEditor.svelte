<script lang="ts">
    import ColorPicker from "@Options/Modules/Options/Components/ColorPicker.svelte";
    import {onMount} from "svelte";
    import LargeSteamButton from "@Content/Steam/LargeSteamButton.svelte";
    import {L} from "@Core/Localization/Localization";
    import {__close, __profile_theme_editor, __save} from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte";

    interface Props {
        onsaved: () => void,
        onclose: () => void
    }

    let { onsaved, onclose: onclose_ }: Props = $props();

    let defaultGradientRight: string = $state("transparent");
    let defaultGradientLeft: string = $state("transparent");
    let defaultGradientBackground: string = $state("transparent");
    let defaultGradientBackgroundRight: string = $state("transparent");
    let defaultGradientBackgroundLeft: string = $state("transparent");
    let defaultColorShowcaseHeader: string = $state("transparent");
    let defaultGradientShowcaseHeaderLeft: string = $state("transparent");
    let defaultBtnBackground: string = $state("transparent");
    let defaultBtnBackgroundHover: string = $state("transparent");
    let defaultBtnOutline: string = $state("transparent");

    let gradientRight: string = $state("transparent");
    let gradientLeft: string = $state("transparent");
    let gradientBackground: string = $state("transparent");
    let gradientBackgroundRight: string = $state("transparent");
    let gradientBackgroundLeft: string = $state("transparent");
    let colorShowcaseHeader: string = $state("transparent");
    let gradientShowcaseHeaderLeft: string = $state("transparent");
    let btnBackground: string = $state("transparent");
    let btnBackgroundHover: string = $state("transparent");
    let btnOutline: string = $state("transparent");

    function onclose(): void {
        document.body.style.setProperty("--gradient-right", null);
        document.body.style.setProperty("--gradient-left", null);
        document.body.style.setProperty("--gradient-background", null);
        document.body.style.setProperty("--gradient-background-right", null);
        document.body.style.setProperty("--gradient-background-left", null);
        document.body.style.setProperty("--color-showcase-header", null);
        document.body.style.setProperty("--gradient-showcase-header-left", null);
        document.body.style.setProperty("--btn-background", null);
        document.body.style.setProperty("--btn-background-hover", null);
        document.body.style.setProperty("--btn-outline", null);
        onclose_();
    }

    function onsave(): void {
        Settings.profile_theme = {
            gradRight: gradientRight,
            gradLeft: gradientLeft,
            gradBg: gradientBackground,
            gradBgRight: gradientBackgroundRight,
            gradBgLeft: gradientBackgroundLeft,
            colorShowcase: colorShowcaseHeader,
            gradShowcaseLeft: gradientShowcaseHeaderLeft,
            btnBg: btnBackground,
            btnBgHover: btnBackgroundHover,
            btnOutline: btnOutline
        };
        onsaved();
    }

    onMount(() => {
        const theme = Settings.profile_theme;
        const styles = window.getComputedStyle(document.body);

        defaultGradientRight              = theme?.gradRight        ?? styles.getPropertyValue("--gradient-right");
        defaultGradientLeft               = theme?.gradLeft         ?? styles.getPropertyValue("--gradient-left");
        defaultGradientBackground         = theme?.gradBg           ?? styles.getPropertyValue("--gradient-background");
        defaultGradientBackgroundRight    = theme?.gradBgRight      ?? styles.getPropertyValue("--gradient-background-right");
        defaultGradientBackgroundLeft     = theme?.gradBgLeft       ?? styles.getPropertyValue("--gradient-background-left");
        defaultColorShowcaseHeader        = theme?.colorShowcase    ?? styles.getPropertyValue("--color-showcase-header");
        defaultGradientShowcaseHeaderLeft = theme?.gradShowcaseLeft ?? styles.getPropertyValue("--gradient-showcase-header-left");
        defaultBtnBackground              = theme?.btnBg            ?? styles.getPropertyValue("--btn-background");
        defaultBtnBackgroundHover         = theme?.btnBgHover       ?? styles.getPropertyValue("--btn-background-hover");
        defaultBtnOutline                 = theme?.btnOutline       ?? styles.getPropertyValue("--btn-outline");

        gradientRight = defaultGradientRight;
        gradientLeft = defaultGradientLeft;
        gradientBackground = defaultGradientBackground;
        gradientBackgroundRight = defaultGradientBackgroundRight;
        gradientBackgroundLeft = defaultGradientBackgroundLeft;
        colorShowcaseHeader = defaultColorShowcaseHeader;
        gradientShowcaseHeaderLeft = defaultGradientShowcaseHeaderLeft;
        btnBackground = defaultBtnBackground;
        btnBackgroundHover = defaultBtnBackgroundHover;
        btnOutline = defaultBtnOutline;
    });

    $effect(() => {
        document.body.style.setProperty("--gradient-right", gradientRight);
        document.body.style.setProperty("--gradient-left", gradientLeft);
        document.body.style.setProperty("--gradient-background", gradientBackground);
        document.body.style.setProperty("--gradient-background-right", gradientBackgroundRight);
        document.body.style.setProperty("--gradient-background-left", gradientBackgroundLeft);
        document.body.style.setProperty("--color-showcase-header", colorShowcaseHeader);
        document.body.style.setProperty("--gradient-showcase-header-left", gradientShowcaseHeaderLeft);
        document.body.style.setProperty("--btn-background", btnBackground);
        document.body.style.setProperty("--btn-background-hover", btnBackgroundHover);
        document.body.style.setProperty("--btn-outline", btnOutline);
    });
</script>


<div class="as-editor">
    <div class="head">
        {L(__profile_theme_editor)}
    </div>

    <ul>
        <li>
            <ColorPicker alpha bind:value={gradientRight} defaultColor={defaultGradientRight}>
                Gradient Right
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={gradientLeft} defaultColor={defaultGradientLeft}>
                Gradient Left
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={gradientBackground} defaultColor={defaultGradientBackground}>
                Gradient Background
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={gradientBackgroundRight} defaultColor={defaultGradientBackgroundRight}>
                Gradient Background Right
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={gradientBackgroundLeft} defaultColor={defaultGradientBackgroundLeft}>
                Gradient Background left
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={colorShowcaseHeader} defaultColor={defaultColorShowcaseHeader}>
                Color Showcase Header
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={gradientShowcaseHeaderLeft} defaultColor={defaultGradientShowcaseHeaderLeft}>
                Gradient Showcase Header Left
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={btnBackground} defaultColor={defaultBtnBackground}>
                Button Background
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={btnBackgroundHover} defaultColor={defaultBtnBackgroundHover}>
                Button Background Hover
            </ColorPicker>
        </li>

        <li>
            <ColorPicker alpha bind:value={btnOutline} defaultColor={defaultBtnOutline}>
                Button Outline
            </ColorPicker>
        </li>
    </ul>

    <div class="actions">
        <LargeSteamButton secondary onclick={onclose}>
            {L(__close)}
        </LargeSteamButton>

        <LargeSteamButton onclick={onsave}>
            {L(__save)}
        </LargeSteamButton>
    </div>
</div>


<style>
    .as-editor {
        padding: 20px;
        position: fixed;
        bottom: 100px;
        right: 50px;
        box-shadow: 0 0 15px black;
        border-radius: 2px;
        background: hsla(from #171d25 h s l / 0.98);
        z-index: 999;
    }

    .head {
        text-transform: uppercase;
    }

    ul,li {
        list-style-type: none;
        padding: 0;
        margin: 0;
    }

    ul {
        margin: 16px 0;
    }

    li + li {
        margin-top: 8px;
    }

    .actions {
        display: flex;
        justify-content: space-between;
    }
</style>