import {L} from "@Core/Localization/Localization";
import {__options_homepage} from "@Strings/_strings";
import Feature from "@Content/Modules/Context/Feature";
import type CApp from "@Content/Features/Store/App/CApp";
import HTML from "@Core/Html/Html";
import SteamFacade from "@Content/Facades/SteamFacade";
import Settings from "@Core/Storage/Settings.svelte";

export default class FReplaceDevPubLinks extends Feature<CApp> {

    public override async isEnabled(): Promise<boolean> {
        return Settings.misc_store;
    }

    public override async apply(): Promise<void> {
        const devs = [...document.querySelectorAll<HTMLAnchorElement>("#genresAndManufacturer > .dev_row:first-of-type > a")];

        // We need to use this element to locate the row that contains developer info, see #1346
        const glanceDevRow = document.getElementById("developers_list")?.parentElement;
        if (glanceDevRow) {
            devs.push(...glanceDevRow.querySelectorAll("a"));
        }

        const pubs = [...document.querySelectorAll<HTMLAnchorElement>("#genresAndManufacturer > .dev_row:nth-of-type(2) > a")];

        const glancePubRow = glanceDevRow?.nextElementSibling;
        if (glancePubRow) {
            pubs.push(...glancePubRow.querySelectorAll("a"));
        }

        const franchiseRow = document.querySelector<HTMLAnchorElement>(".details_block > .dev_row:nth-of-type(3) > a");
        const franchise = franchiseRow ? [franchiseRow] : [];

        for (const node of [...devs, ...pubs, ...franchise]) {
            const homepageLink = new URL(node.href);
            if (homepageLink.pathname.startsWith("/search/") || homepageLink.hostname !== location.hostname) { continue; }

            let type: string;
            if (devs.includes(node)) {
                type = "developer";
            } else if (pubs.includes(node)) {
                type = "publisher";
            } else if (franchiseRow === node) {
                type = "franchise";
            } else {
                continue;
            }

            const name = node.textContent!;
            const searchParam = name.includes('&') ? 'term' : type;
            node.href = `https://store.steampowered.com/search/?${searchParam}=${encodeURIComponent(name)}`;
            
            HTML.afterEnd(node, ` <span class="as-homepage">(<a href="${homepageLink.href}">${L(__options_homepage)}</a>)</span>`);
        }

        for (const moreBtn of document.querySelectorAll(".dev_row > .more_btn")) {
            moreBtn.remove();
        }

        SteamFacade.collapseLongStrings(".dev_row .summary.column");
    }
}
