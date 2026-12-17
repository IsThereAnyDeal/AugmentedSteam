import Feature from "@Content/Modules/Context/Feature";
import type CSearch from "@Content/Features/Store/Search/CSearch";

export default class FIFeelLucky extends Feature<CSearch> {

    override async isEnabled(): Promise<boolean> {
        // enabled by using search param
        return true;
    }

    override async apply(): Promise<void> {
        if ((new URLSearchParams(window.location.search ?? "")).has("ifeellucky")) {
            const firstResult = document.querySelector<HTMLAnchorElement>("a.search_result_row");
            if (firstResult && firstResult.href) {
                window.location.href = firstResult.href;
            }
        }
    }
}
