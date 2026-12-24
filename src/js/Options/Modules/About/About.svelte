<script lang="ts">
    import {
        __about,
        __acknowledgements,
        __helpTranslate,
        __options_about_andEveryoneWho,
        __options_about_contributed,
        __options_about_specialThanks,
        __options_aboutDesc,
        __options_aboutDescLinks,
        __options_lang_brazilian,
        __options_lang_bulgarian,
        __options_lang_czech,
        __options_lang_danish,
        __options_lang_dutch,
        __options_lang_finnish,
        __options_lang_french,
        __options_lang_german,
        __options_lang_greek,
        __options_lang_hungarian,
        __options_lang_indonesian,
        __options_lang_italian,
        __options_lang_japanese,
        __options_lang_koreana,
        __options_lang_latam,
        __options_lang_norwegian,
        __options_lang_polish,
        __options_lang_portuguese,
        __options_lang_romanian,
        __options_lang_russian,
        __options_lang_schinese,
        __options_lang_spanish,
        __options_lang_swedish,
        __options_lang_tchinese,
        __options_lang_thai,
        __options_lang_turkish,
        __options_lang_ukrainian,
        __options_lang_vietnamese,
        __options_maintainers,
        __originalAuthors,
        __translation,
        __viewAll,
        __website,
    } from "@Strings/_strings";
    import LocaleLegacyCredits from "./LocaleLegacyCredits";
    import Info from "@Core/Info";
    import Localization, {L} from "@Core/Localization/Localization";
    import DOMPurify from "dompurify";
    import Config from "config";
    import untypedContributors from "@Strings/../_contributors.json";
    import Section from "@Options/Modules/Options/Components/Section.svelte";
    import Sidebar from "@Options/Modules/Sidebar.svelte";

    const Contributors: Record<string, string[]> = untypedContributors;

    interface Props {
        observer: IntersectionObserver,
        selected: string
    }

    let { observer, selected }: Props = $props();

    let sidebar = $state() as Sidebar;

    let localeMap: Array<[string, string]> = $state([
        ["bg", __options_lang_bulgarian],
        ["cs", __options_lang_czech],
        ["da", __options_lang_danish],
        ["de", __options_lang_german],
        ["el", __options_lang_greek],
        ["es-419", __options_lang_latam],
        ["es-ES", __options_lang_spanish],
        ["fi", __options_lang_finnish],
        ["fr", __options_lang_french],
        ["hu", __options_lang_hungarian],
        ["id", __options_lang_indonesian],
        ["it", __options_lang_italian],
        ["ja", __options_lang_japanese],
        ["ko", __options_lang_koreana],
        ["nl", __options_lang_dutch],
        ["no", __options_lang_norwegian],
        ["pl", __options_lang_polish],
        ["pt-BR", __options_lang_brazilian],
        ["pt-PT", __options_lang_portuguese],
        ["ro", __options_lang_romanian],
        ["ru", __options_lang_russian],
        ["sv-se", __options_lang_swedish],
        ["th", __options_lang_thai],
        ["tr", __options_lang_turkish],
        ["ua", __options_lang_ukrainian],
        ["vi", __options_lang_vietnamese],
        ["zh-CN", __options_lang_schinese],
        ["zh-TW", __options_lang_tchinese],
    ]);

    // svelte-ignore state_referenced_locally
    localeMap = localeMap.sort((a, b) => L(a[1]).localeCompare(L(b[1])));

    async function getCoverage(code: string): Promise<number> {
        if (code === "en") {
            return 100;
        }
        const locale = await Localization.load(code);
        return 100 * locale.stats.translated / locale.stats.strings;
    }
</script>


<Sidebar bind:this={sidebar} {selected} />

<div>
    <Section title={L(__about)} {sidebar} {observer} id="about">
        <p class="about__version">v{Info.version}</p>
        <p>{L(__options_aboutDesc)}</p>
        <p>{@html DOMPurify.sanitize(L(__options_aboutDescLinks, {
                website: `<a href="${Config.PublicHost}">${L(__website).toLowerCase()}</a>`,
                discord: `<a href="${Config.ITADDiscord}">Discord</a>`
            }))}</p>
    </Section>

    <Section title={L(__options_maintainers)} {sidebar} {observer} id="maintainers">
        <a href="https://github.com/tfedor">Tomáš Fedor</a>
    </Section>

    <Section title={L(__options_about_specialThanks)} {sidebar} {observer} id="thanks">
        <ul>
            <li>przemo20</li>
            <li><a href="https://steamcommunity.com/id/candela97/">Candela97</a></li>
            <li><a href="https://steamcommunity.com/id/makko2305/">MxtOUT</a></li>
            <li>
                {@html DOMPurify.sanitize(L(__options_about_andEveryoneWho, {
                    contributed: `<a href="https://github.com/IsThereAnyDeal/AugmentedSteam/graphs/contributors">${L(__options_about_contributed)}</a>`
                }))}
            </li>
        </ul>
    </Section>

    <Section title={L(__translation)} {sidebar} {observer} id="translations">
        <a target="blank" href="https://poeditor.com/join/project/yGk0CFH2Uu">{L(__helpTranslate)}</a>

        {#each localeMap as [lang, locale]}
            <div class="lang">
                <h3 class="lang__name">{L(locale)}</h3>
                <div class="lang__perc">
                    {#await getCoverage(lang) then coverage}
                        {coverage.toFixed(1)}%
                    {/await}
                </div>
                <div class="lang__credits">{Contributors[lang]?.join(", ") ?? ""}</div>

                {#if LocaleLegacyCredits[lang]}
                    <div class="lang__credits">{LocaleLegacyCredits[lang] ?? ""}</div>
                {/if}
            </div>
        {/each}
    </Section>

    <Section title={L(__acknowledgements)} {sidebar} {observer} id="ack">
        <ul>
            <li>gekkedev <a href="https://github.com/gekkedev/SteamSupportInfoLeaker">SteamSupportInfoLeaker</a></li>
            <li><a href="https://www.svgrepo.com/svg/5133/save">Save SVG Vector</a> is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
            <li><a href="https://www.flaticon.com/free-icon/linux_121147">Icon</a> made by <a href="https://www.flaticon.com/authors/freepik" title="Freepik">Freepik</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a></li>
            <li><a href="https://fontawesome.com">FontAwesome</a></li>
        </ul>
    </Section>

    <Section title={L(__originalAuthors)} {sidebar} {observer} id="original">
        <ul>
            <li>Jason Shackles <a href="https://steamcommunity.com/profiles/76561198040672342" id="jshackles_steam">jshackles</a></li>
            <li>Dan C. <a href="https://steamcommunity.com/profiles/76561198012785113" id="JoiNNN_steam">JoiNNN</a></li>
            <li>Ben Williams <a href="https://steamcommunity.com/profiles/76561198000198761" id="smashman_steam">smash.mn</a></li>
            <li>
                <div id="view_all">
                    <a href="https://github.com/jshackles/Enhanced_Steam/graphs/contributors">{L(__viewAll)}</a>
                </div>
            </li>
        </ul>
    </Section>
</div>


<style>
    ul {
        margin: 0;
        padding: 0;
        line-height: 2;
    }

    li {
        font-size: 1.5rem;
        list-style-type: none;
        margin: 0;
        padding: 0;
    }

    .about__version {
        color: var(--text-sub);
    }
    .lang {
        margin-top: 30px;
    }
    .lang__name {
        margin: 0;
    }
    .lang__perc {
        font-size: 0.8em;
        color: var(--text-sub);
        margin-bottom: 5px;
    }
    .lang__credits {
        font-size: 0.9em;
        line-height: 1.25;
        margin-top: 5px;
    }
</style>
