<script lang="ts">
    import {
        __cancel,
        __options_icon, __options_links_common, __options_links_custom,
        __options_links_note,
        __options_links_url,
        __options_name,
        __save
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import Modal from "@Core/Modals/Contained/Modal.svelte";

    interface Props {
        name: string,
        url: string,
        icon: string,
        onsave: (name: string, url: string, icon: string) => void,
        oncancel: () => void,
    }

    let { name, url, icon, onsave: onsave_, oncancel }: Props = $props();

    let form = $state() as HTMLFormElement;

    function onsave(): void {
        if (!form.reportValidity()) {
            return;
        }
        onsave_(name, url, icon);
    }

    function useCommon(key: string) {
        switch(key) {
            case "steamcardexchange":
                name = "Steam Card Exchange";
                url = "https://www.steamcardexchange.net/index.php?gamepage-appid-[COMMUNITY-APPID]/";
                icon = "extension://img/links/steamcardexchange.png";
                break;
            case "protondb":
                name = "ProtonDB";
                url = "https://www.protondb.com/app/[APPID]/";
                icon = "extension://img/links/protondb.png";
                break;
            case "completionist.me":
                name = "Completionist.me";
                url = "https://completionist.me/steam/app/[APPID]/";
                icon = "extension://img/links/completionistme.png";
                break;
            case "pcgw":
                name = "PCGamingWiki";
                url = "https://pcgamingwiki.com/api/appid.php?appid=[APPID]";
                icon = "extension://img/links/pcgw.png";
                break;
            case "twitch":
                name = "Twitch";
                url = "https://www.twitch.tv/directory/game/[NAME]";
                icon = "extension://img/links/twitch.png";
                break;
            case "youtube":
                name = "YouTube";
                url = "https://www.youtube.com/results?search_query=[NAME]";
                icon = "extension://img/links/youtube.png";
                break;
            case "youtube-gameplay":
                name = "YouTube Gameplay";
                url = "https://www.youtube.com/results?search_query=[NAME] \"PC\" Gameplay";
                icon = "extension://img/links/youtube.png";
                break;
            case "youtube-reviews":
                name = "YouTube Reviews";
                url = "https://www.youtube.com/results?search_query=[NAME] \"PC\" Review";
                icon = "extension://img/links/youtube.png";
                break;
            case "barter.vg":
                name = "Barter.vg";
                url = "https://barter.vg/steam/[ID]/";
                icon = "extension://img/links/bartervg.png";
                break;
            case "google":
                name = "Google";
                url = "https://www.google.com/search?q=[ID]+[NAME]";
                icon = "https://www.google.com/images/branding/product/ico/googleg_lodp.ico";
        }
    }
</script>


<Modal title={L(__options_links_custom)} buttons={{
    primary: L(__save),
    cancel: L(__cancel)
}} onprimary={onsave} {oncancel}>
    <form bind:this={form}>
        <div class="field">
            <div class="title">{L(__options_name)}</div>
            <input type="text" class="inpt" size="30" maxlength="30" placeholder="Name" required bind:value={name}>
        </div>

        <div class="field">
            <div class="title">{__options_links_url}</div>
            <input type="url" class="inpt" placeholder="https://" required bind:value={url}>
            <ul>
                <li>[ID]</li>
                <li>[APPID]</li>
                <li>[COMMUNITY-APPID]</li>
                <li>[NAME]</li>
                <li>[SLUG-]</li>
                <li>[SLUG_]</li>
            </ul>

            <div class="note">{L(__options_links_note)}</div>
        </div>

        <div class="field">
            <div class="title">{L(__options_icon)}</div>
            <input type="url" class="inpt" placeholder="https://" bind:value={icon}>
        </div>

        <div class="field">
            <div class="title">{L(__options_links_common)}</div>
            <div class="common">
                <button type="button" onclick={() => useCommon("steamcardexchange")}>Steam Card Exchange</button>
                <button type="button" onclick={() => useCommon("protondb")}>Proton.db</button>
                <button type="button" onclick={() => useCommon("completionist.me")}>Completionist.me</button>
                <button type="button" onclick={() => useCommon("pcgw")}>PCGW</button>
                <button type="button" onclick={() => useCommon("twitch")}>Twitch</button>
                <button type="button" onclick={() => useCommon("youtube")}>YouTube</button>
                <button type="button" onclick={() => useCommon("youtube-gameplay")}>YouTube Gameplay</button>
                <button type="button" onclick={() => useCommon("youtube-reviews")}>YouTube Reviews</button>
                <button type="button" onclick={() => useCommon("barter.vg")}>Barter.vg</button>
                <button type="button" onclick={() => useCommon("google")}>Google</button>
            </div>
        </div>
    </form>
</Modal>


<style>
    .field {
        &:last-child {
            margin-bottom: var(--spacing-8);
        }

        & + .field {
            margin-top: var(--spacing-5);
        }

        & .title {
            font-family: "Roboto Condensed", sans-serif;
            color: var(--text-color);
            font-size: 18px;
        }

        & .note {
            border-left: 4px solid var(--accent);
            border-radius: 4px;
            display: flex;
            align-items: center;
            background: hsla(from var(--accent) h s l / 0.2);
            padding: var(--spacing-3);
            color: var(--text-bright);
            font-size: 13px;
            margin-top: var(--spacing-1);
        }
    }

    ul {
        margin: var(--spacing-1) 0 var(--spacing-2) 0;
        padding: 0;
        list-style-type: none;
        display: flex;
        flex-wrap: wrap;
        font-size: 12px;
        color: var(--text-sub);
        gap: var(--spacing-1) 2px;

        & li {
            background: hsla(from var(--input-bg-color) h s l / 0.5);
            padding: 2px 6px;
            border-radius: 2px;
        }
    }

    input[type=url] {
        width: 100%;
    }

    .common {
        display: flex;
        flex-wrap: wrap;
        max-width: 600px;
        gap: 2px var(--spacing-1);

        & button {
            padding: 2px 8px;
            border: 1px solid hsla(from var(--accent) h s l / 0.2);
            border-radius: 2px;
            text-wrap: nowrap;
            transition: background 200ms;

            &:hover {
                background: var(--secondary);
            }
        }
    }
</style>
