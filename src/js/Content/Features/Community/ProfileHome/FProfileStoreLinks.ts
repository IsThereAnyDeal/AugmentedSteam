import Feature from "@Content/Modules/Context/Feature";
import {__visitStore} from "@Strings/_strings";
import {L} from "@Core/Localization/Localization";
import CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Settings from "@Core/Storage/Settings.svelte";

export default class FProfileStoreLinks extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        for (const node of document.querySelectorAll<HTMLAnchorElement>(".game_name .whiteLink")) {
            const br = document.createElement("br");
            const a = document.createElement("a");
            a.textContent = L(__visitStore);
            a.classList.add("whiteLink");
            a.style.fontSize = "10px";
            a.href = node.href
                .replace("https://steamcommunity.com", "https://store.steampowered.com")
                .replace(/(\/app\/\d+).*/, "$1");

            node.insertAdjacentElement("afterend", a);
            node.insertAdjacentElement("afterend", br);
        }
    }
}
