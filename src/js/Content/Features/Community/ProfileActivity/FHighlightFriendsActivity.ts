import AppId from "@Core/GameId/AppId";
import CProfileActivity from "@Content/Features/Community/ProfileActivity/CProfileActivity";
import Feature from "@Content/Modules/Context/Feature";
import type {ASEvent} from "@Content/Modules/Events/ASEventHandler";
import HighlightsTagsUtils2, {EHighlightStyle} from "@Content/Modules/Highlights/HighlightsTagsUtils2";

export default class FHighlightFriendsActivity extends Feature<CProfileActivity> {

    #highlighter: HighlightsTagsUtils2;

    constructor(context: CProfileActivity) {
        super(context);

        this.#highlighter = new HighlightsTagsUtils2();
    }

    override async isEnabled(): Promise<boolean> {
        return this.#highlighter.isEnabled();
    }

    override async apply(): Promise<string|null> {
        this.#highlighter.insertStyles();
        this.context.onContent.subscribe((e: ASEvent<HTMLElement>) => this.#callback(e.data))
        return null;
    }

    async #callback(parent: Document|HTMLElement = document): Promise<void> {

        const appids: Set<number> = new Set<number>();
        const linkNodes: Array<[AppId, HTMLAnchorElement]> = [];

        for (const link of parent.querySelectorAll<HTMLAnchorElement>(".blotter_block :not(.gameLogo) > a[href*=\"/app/\"]:not(:has(img))")) {
            const appid = AppId.fromUrl(link.href);
            if (appid === null) {
                continue;
            }

            if (link.childElementCount > 0) {
                continue;
            }

            const o = new AppId(appid);
            appids.add(o.number);
            linkNodes.push([o, link]);
        }

        const highlightMap = await this.#highlighter.query([...appids].map(value => new AppId(value)));
        for (const [appid, node] of linkNodes) {
            const setup = highlightMap.get(appid.string);
            this.#highlighter.highlight(setup?.h, EHighlightStyle.Color, node);
            this.#highlighter.tags(setup?.t, node);
        }
    }
}
