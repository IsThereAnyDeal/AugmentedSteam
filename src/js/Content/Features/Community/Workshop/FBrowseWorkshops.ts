import AppId from "@Content/Modules/GameId/AppId";
import type CWorkshop from "@Content/Features/Community/Workshop/CWorkshop";
import Feature from "@Content/Modules/Context/Feature";
import HTML from "@Core/Html/Html";
import RequestData from "@Content/Modules/Data/RequestData";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import Settings from "@Core/Storage/Settings.svelte";

export default class FBrowseWorkshops extends Feature<CWorkshop> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {

        for (const a of document.querySelectorAll<HTMLAnchorElement>(".browseOption a")) {
            a.addEventListener("click", e => {
                e.preventDefault();
            });

            const tab = a.closest<HTMLElement>(".browseOption")!;
            tab.onclick = null;

            tab.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.#changeTab(tab, a);
            }, true);
        }
    }

    async #changeTab(tab: HTMLElement, a: HTMLAnchorElement, start: number = 0, count: number = 8): Promise<void> {
        if (tab.classList.contains("selected")) {
            return;
        }

        const selectedTab = document.querySelector(".browseOption.selected");
        selectedTab?.classList.remove("selected");
        selectedTab?.classList.add("notSelected");

        tab.classList.remove("notSelected");
        tab.classList.add("selected");
        if (!tab.querySelector(".rightbox_list_selection_background")) {
            const selection = document.createElement("div");
            selection.classList.add("rightbox_list_selection_background");
            tab.insertAdjacentElement("afterbegin", selection);
        }

        const url = new URL(a.href, "https://steamcommunity.com/workshop/");
        const query = url.searchParams.get("browsesort");
        if (!query) {
            throw new Error();
        }

        window.history.pushState(null, "", url.search);

        const container = document.querySelector("#workshop_appsRows")!;
        HTML.inner(container,
            `<div class="LoadingWrapper">
                <div class="LoadingThrobber" style="margin: 170px auto;">
                    <div class="Bar Bar1"></div>
                    <div class="Bar Bar2"></div>
                    <div class="Bar Bar3"></div>
                </div>
            </div>`);

        const params = new URLSearchParams({
            query,
            start: String(start),
            count: String(count)
        });
        const result = await RequestData.getJson<{
            results_html: string,
            total_count: number
        }>(`https://steamcommunity.com/sharedfiles/ajaxgetworkshops/render/?${params}`);
        HTML.inner(container, result.results_html);

        // Restore onclick attribute
        for (const img of document.querySelectorAll<HTMLImageElement>(".appCover img")) {
            const appid = AppId.fromCDNUrl(img.src);
            img.closest(".app")!.addEventListener("click", () => {
                if (window.top) {
                    window.top.location.href = `https://steamcommunity.com/app/${appid}/workshop/`;
                }
            });
        }

        DOMHelper.insertScript("scriptlets/Community/Workshop/changeTab.js", {
            query,
            totalCount: result.total_count,
            count
        });
    }
}
