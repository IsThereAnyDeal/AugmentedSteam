<script lang="ts">
    import {
        __customBackground,
        __profile_bg_howto,
        __profile_bg_info, __profile_bg_none,
        __profile_bg_override,
        __thewordclear,
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import LargeSteamButton from "@Content/Steam/LargeSteamButton.svelte";
    import type CustomBackground from "@Content/Features/Community/CustomBackground.svelte";

    interface Props {
        bg: CustomBackground
    }

    let { bg }: Props = $props();

    function onclear(): void {
        bg.clear();
    }
</script>


<section>
    <header>{L(__profile_bg_override)}</header>
    <div class="as-body">
        <p>{L(__profile_bg_info)}</p>
        <p>{L(__profile_bg_howto)}</p>

        <div>
            <div class="as-preview">
                {#if bg.hasBg}
                    <img src={bg.url} alt="Background preview" />
                {:else}
                    <div class="no-bg">{L(__profile_bg_none)}</div>
                {/if}
            </div>

            <div class="as-actions">
                <LargeSteamButton disabled={!bg.hasBg} onclick={onclear}>
                    {L(__thewordclear)}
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
        margin: 12px 0;

        & img {
            display: block;
            margin: auto;
            max-width: 100%;
        }

        & .no-bg {
            height: 120px;
            background: #0003;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }

    .as-actions {
        margin-top: 12px;
        display: flex;
        justify-content: flex-end;
    }
</style>