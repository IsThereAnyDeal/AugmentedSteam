<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {__twitch_nowStreaming, __twitch_viewers} from "@Strings/_strings";

    interface Props {
        username: string,
        channelUrl: string,
        previewUrl: string,
        game: string,
        viewers: number
    }

    let { username, channelUrl, previewUrl, game, viewers }: Props = $props();
</script>


<div class="profile_customization" id="es_twitch">
    <div class="profile_customization_header">
        {L(__twitch_nowStreaming, {username})}
    </div>
    <a class="as-stream" href={channelUrl}>
        <div class="as-preview">
            <img src={previewUrl} alt="Stream preview" />
            <img src="https://store.cloudflare.steamstatic.com/public/shared/images/apphubs/play_icon80.png" class="as-play" alt="">
            <div class="as-live">Live on <span class="as-twitch">Twitch</span></div>
        </div>
        <div class="as-title">
            <span class="live_stream_app">{game}</span>
            <span class="live_steam_viewers">{viewers} {L(__twitch_viewers)}</span>
        </div>
    </a>
</div>


<style>
    /***************************************
     * User profiles
     * FTwitchShowcase
     **************************************/
    .as-stream {
        position: relative;
        display: block;
        background: #396685;
    }
    .as-play {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        z-index: 2;
    }
    .as-live {
        white-space: nowrap;
        height: 13px;
        position: absolute;
        top: 15px;
        left: 0;
        overflow: hidden;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-size: 12px;
        padding: 3px 6px 3px 20px;
        box-shadow: 0 0 7px #a94847;
        background: black;
    }
    .as-twitch {
        color: #4b367c;
        font-weight: bold;
    }
    .as-title {
        display: flex;
        justify-content: space-between;
        padding: 2px 10px;
    }

    img {
        display: block;
    }
</style>