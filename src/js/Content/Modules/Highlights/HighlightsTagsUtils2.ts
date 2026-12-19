import Settings from "@Core/Storage/Settings.svelte";
import DynamicStore from "@Content/Modules/Data/DynamicStore";
import ITAD from "@Content/Modules/ITAD";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import Tags from "@Content/Modules/Highlights/Tags.svelte";
import type GameId from "@Content/Modules/GameId/GameId";
import {mount, tick, unmount} from "svelte";

export const enum EHighlightStyle {
    BgGradient,
    Color,
    Outline
}

export interface Options {
    owned: boolean,
    wishlisted: boolean,
    followed: boolean,
    ignored: boolean,
    ignoredOwned: boolean,
    collected: boolean,
    waitlisted: boolean,
}

export type ItemSetup = {
    h?: Array<keyof Options>,
    t?: Array<keyof Options>
}|null

export type HighlightMap = Map<string, ItemSetup>;

export default class HighlightsTagsUtils2 {

    private static stylesInserted: boolean = false;

    private readonly settings: Options;
    private readonly cache: Map<string, ItemSetup>;

    private tagsComponents: Tags[] = [];

    constructor(options: Partial<Options> = {}) {
        let settings: Options = {
            owned:        Settings.highlight_owned         || Settings.tag_owned,
            wishlisted:   Settings.highlight_wishlist      || Settings.tag_wishlist,
            followed:     Settings.highlight_followed      || Settings.tag_followed,
            ignored:      Settings.highlight_notinterested || Settings.tag_notinterested,
            ignoredOwned: Settings.highlight_ignored_owned || Settings.tag_ignored_owned,
            collected:    Settings.highlight_collection    || Settings.tag_collection,
            waitlisted:   Settings.highlight_waitlist      || Settings.tag_waitlist,
        }

        for (let [key, value] of Object.entries(options) as Array<[keyof Options, boolean]>) {
            settings[key] &&= value;
        }

        this.settings = settings;
        this.cache = new Map();
    }

    public isEnabled(): boolean {
        return Object.values(this.settings).some(x => x);
    }

    public insertStyles(): void {
        if (HighlightsTagsUtils2.stylesInserted) { return; }
        HighlightsTagsUtils2.stylesInserted = true;

        /*
         * NOTE: the sequence of these entries determines the precendence of the highlights!
         * The later it appears in the array, the higher its precedence
         */
        const colors: Record<keyof Options, string> = {
            ignoredOwned: Settings.highlight_ignored_owned_color,
            ignored:      Settings.highlight_notinterested_color,
            followed:     Settings.highlight_followed_color,
            waitlisted:   Settings.highlight_waitlist_color,
            wishlisted:   Settings.highlight_wishlist_color,
            collected:    Settings.highlight_collection_color,
            owned:        Settings.highlight_owned_color,
        };

        const css = [];
        for (const [name, color] of Object.entries(colors)) {
            css.push(
                `[data-ashbg="${name}"] {
                    background: linear-gradient(135deg, hsla(from ${color} h s l / 0.1) 10%, hsla(from ${color} h s l / 0.5) 100%) !important;
                }
                [data-ashoutline="${name}"] {
                    outline: solid ${color};
                }
                [data-ashcolor="${name}"] {
                    background: none !important; color: ${color};
                }`
            );
        }

        DOMHelper.insertCSS(css.join("\n"));
    }

    public async query(ids: GameId[]): Promise<HighlightMap> {
        const result: Map<string, ItemSetup> = new Map();

        if (ids.length === 0) {
            return result;
        }

        let query: GameId[] = [];

        for(let id of ids) {
            if (this.cache.has(id.string)) {
                result.set(id.string, this.cache.get(id.string)!);
            } else {
                query.push(id);
            }
        }

        if (query.length > 0) {
            const storeIds = query.map(id => id.string);

            const settings = this.settings;
            const includeDsInfo = settings.owned || settings.wishlisted || settings.followed || settings.ignored || settings.ignoredOwned;
            const dsStatus = includeDsInfo
                ? await DynamicStore.getAppsStatus(storeIds)
                : {
                    ignored: new Set<string>(),
                    ignoredOwned: new Set<string>(),
                    owned: new Set<string>(),
                    wishlisted: new Set<string>(),
                    followed: new Set<string>()
                };

            const [inCollection, inWaitlist] = await Promise.all([
                settings.collected ?
                    ITAD.getInCollection(storeIds)
                    : Promise.resolve(new Set<string>()),
                settings.waitlisted
                    ? ITAD.getInWaitlist(storeIds)
                    : Promise.resolve(new Set<string>())
            ]);

            for (const id of query) {
                const storeId = id.string;
                let high: Array<keyof Options> = [];
                let tags: Array<keyof Options> = [];

                if (settings.owned && dsStatus.owned.has(storeId)) {
                    if (Settings.highlight_owned) { high.push("owned"); }
                    if (Settings.tag_owned)       { tags.push("owned"); }
                }

                if (settings.followed && dsStatus.followed.has(storeId)) {
                    if (Settings.highlight_followed) { high.push("followed"); }
                    if (Settings.tag_followed)       { tags.push("followed"); }
                }

                if (settings.wishlisted && dsStatus.wishlisted.has(storeId)) {
                    if (Settings.highlight_wishlist) { high.push("wishlisted"); }
                    if (Settings.tag_wishlist)       { tags.push("wishlisted"); }
                }

                if (settings.ignored && dsStatus.ignored.has(storeId)) {
                    if (Settings.highlight_notinterested) { high.push("ignored"); }
                    if (Settings.tag_notinterested)       { tags.push("ignored"); }
                }

                if (settings.ignoredOwned && dsStatus.ignoredOwned.has(storeId)) {
                    if (Settings.highlight_ignored_owned) { high.push("ignoredOwned"); }
                    if (Settings.tag_ignored_owned)       { tags.push("ignoredOwned"); }
                }

                if (inCollection.has(storeId)) {
                    if (Settings.highlight_collection) { high.push("collected"); }
                    if (Settings.tag_collection)       { tags.push("collected"); }
                }

                if (inWaitlist.has(storeId)) {
                    if (Settings.highlight_waitlist) { high.push("waitlisted"); }
                    if (Settings.tag_waitlist)       { tags.push("waitlisted"); }
                }

                let setup: ItemSetup = null;
                if (high.length > 0) {
                    setup ??= {};
                    setup.h = high;
                }
                if (tags.length > 0) {
                    setup ??= {};
                    setup.t = tags;
                }

                result.set(storeId, setup);
                this.cache.set(storeId, setup);
            }
        }

        return result;
    }

    public highlight(options: Array<keyof Options>|undefined, style: EHighlightStyle, node: HTMLElement): void {
        if (!options || options.length === 0) {
            return;
        }

        let suffix = "";
        switch(style) {
            case EHighlightStyle.BgGradient: suffix = "bg";       break;
            case EHighlightStyle.Color:      suffix = "color"; break;
            case EHighlightStyle.Outline:    suffix = "outline";  break;
        }

        for (const option of options) {
            node.dataset[`ash${suffix}`]=option;
        }
    }

    public tags(
        options: Array<keyof Options>|undefined,
        target: Element,
        anchor: HTMLElement|undefined=undefined
    ): void {
        if (!options || options.length === 0) {
            return;
        }

        if (target.querySelector(".as-tags")) {
            return;
        }

        const tags = mount(Tags, {
            target,
            anchor,
            props: {options}
        }) as Tags;

        this.tagsComponents.push(tags);
    }

    public async clearDisconnectedTags(): Promise<void> {
        await tick();
        this.tagsComponents = this.tagsComponents.filter(tags => {
            const connected = tags.isConnected();
            if (!connected) {
                unmount(tags);
            }
            return connected;
        })
    }
}
