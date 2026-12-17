
interface TLang {
    code: string,
    locale?: string
}

export default class Language {

    static readonly map: Record<string, TLang> ={
        english:    { code: "en" },
        bulgarian:  { code: "bg" },
        czech:      { code: "cs" },
        danish:     { code: "da" },
        dutch:      { code: "nl" },
        finnish:    { code: "fi" },
        french:     { code: "fr" },
        greek:      { code: "el" },
        german:     { code: "de" },
        hungarian:  { code: "hu" },
        italian:    { code: "it" },
        japanese:   { code: "ja" },
        koreana:    { code: "ko" },
        norwegian:  { code: "no" },
        polish:     { code: "pl" },
        portuguese: { code: "pt-PT" },
        brazilian:  { code: "pt-BR" },
        russian:    { code: "ru" },
        romanian:   { code: "ro" },
        schinese:   { code: "zh-CN" },
        spanish:    { code: "es-ES" },
        latam:      { code: "es-419" },
        swedish:    { code: "sv-SE" },
        tchinese:   { code: "zh-TW" },
        thai:       { code: "th", locale: "th-TH-u-ca-gregory" },
        turkish:    { code: "tr" },
        ukrainian:  { code: "ua", locale: "uk" },
        vietnamese: { code: "vi" },
    };

    readonly #name: string;
    readonly #code: string|null;
    readonly #locale: string|null;

    static get default(): Language {
        return new Language("english");
    }

    constructor(language: string) {
        this.#name = language;

        const lang = Language.map[language];
        this.#code = lang?.code ?? null;
        this.#locale = lang?.locale ?? lang?.code ?? null
        // TODO should we throw when there is unsupported language?
    }

    get name(): string {
        return this.#name;
    }

    get code(): string|null {
        return this.#code;
    }

    get locale(): string|null {
        return this.#locale;
    }

    isOneOf(...languages: string[]) {
        return languages.includes(this.#name);
    }
}

