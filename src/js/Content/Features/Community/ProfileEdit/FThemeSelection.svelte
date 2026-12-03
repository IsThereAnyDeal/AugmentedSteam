<script lang="ts">
    import {
        __profile_theme_editInEditor,
        __profile_theme_info,
        __profile_theme_none,
        __profile_theme_override,
        __thewordclear,
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import LargeSteamButton from "@Content/Steam/LargeSteamButton.svelte";
    import Settings from "@Options/Data/Settings";

    let theme = $state(Settings.profile_theme);

    function onclear(): void {
        Settings.profile_theme = null;
        theme = null;
    }
</script>


<section>
    <header>{L(__profile_theme_override)}</header>
    <div class="as-body">
        <p>{L(__profile_theme_info)}</p>

        <div>
            <div class={["as-preview", {"no-theme": theme === null}]}
                 style:--gradient-background={theme?.gradBg ?? undefined}
                 style:--gradient-right={theme?.gradRight ?? undefined}
                 style:--gradient-left={theme?.gradLeft ?? undefined}
                 style:--gradient-background-right={theme?.gradBgRight ?? undefined}
                 style:--gradient-background-left={theme?.gradBgLeft ?? undefined}>

                {#if !theme}
                    {L(__profile_theme_none)}
                {/if}
            </div>

            <div class="as-actions">
                <LargeSteamButton secondary disabled={theme === null} onclick={onclear}>
                    {L(__thewordclear)}
                </LargeSteamButton>

                <LargeSteamButton href="/my/#theme-editor" target="_blank" disabled={theme === null}>
                    {L(__profile_theme_editInEditor)}
                </LargeSteamButton>
            </div>
        </div>
    </div>
</section>


<style>
    header {
        color: #acb2b8;
        text-transform: uppercase;
        user-select: none;
        letter-spacing: initial;
        margin-bottom: 4px;
        font-size: 13px;
        font-weight: 300;
        line-height: 19px;
    }

    .as-body {
        background-color: #0003;
        border-radius: 3px;
        padding: 20px;
        overflow: auto;
    }

    p {
        margin: 0;
        font-size: 12px;

        & + p {
            margin-top: 8px;
        }
    }

    .as-preview {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 400px;
        margin: 12px 0;
        background: var(--gradient-background, #0003);
        background-image:
            radial-gradient( farthest-side at top right, var(--gradient-right), transparent),
            radial-gradient( farthest-corner at top left, var(--gradient-left), transparent),
            radial-gradient( farthest-corner at bottom right, var(--gradient-background-right), transparent),
            radial-gradient( farthest-corner at bottom left, var(--gradient-background-left), transparent);

        &.no-theme {
            height: 120px;
        }
    }

    .as-actions {
        display: flex;
        justify-content: space-between;
    }
</style>