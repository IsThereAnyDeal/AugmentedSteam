import AppId from "@Content/Modules/GameId/AppId";
import {__viewInStore} from "@Strings/_strings";
import {L} from "@Core/Localization/Localization";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Feature from "@Content/Modules/Context/Feature";
import RequestData from "@Content/Modules/Data/RequestData";
import HTML from "@Core/Html/Html";
import Settings from "@Core/Storage/Settings.svelte";

/**
 * Makes game in "currently in game" status clickable
 */
export default class FInGameStoreLink extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        if (this.context.isPrivateProfile) {
            this.message("Private profile");
            return;
        }

        const gameNameNode = document.querySelector<HTMLElement>(".profile_in_game_name");
        if (gameNameNode === null
            // Non-Steam game or private
            || gameNameNode.textContent!.trim() === ""
        ) {
            return;
        }

        let appid: number|null = null;

        // Try to get appid from the deprecated "report abuse" form (only appears when logged in)
        const node = document.querySelector<HTMLInputElement>("input[name=ingameAppID]");
        if (node) {
            appid = Number(node.value);
        } else {
            // Otherwise fetch the profile's miniprofile data
            const node = document.querySelector<HTMLElement>("[data-miniprofile]");
            if (!node) {
                throw new Error("Node with miniprofile data not found");
            }

            const data = await RequestData.getJson<{
                in_game?: {
                    name: string, // Might be empty
                    is_non_steam: boolean,
                    logo?: string,
                }
            }>(`https://steamcommunity.com/miniprofile/${node.dataset.miniprofile}/json/`, {credentials: "omit"});

            if (data.in_game?.logo) {
                appid = AppId.fromCDNUrl(data.in_game.logo);
            }
        }

        if (!appid) {
            throw new Error("Failed to find appid");
        }

        // Find the text node and replace it to avoid removing the `.private_app_indicator` image
        for (const n of gameNameNode.childNodes) {
            if (n.nodeType === Node.TEXT_NODE && n.textContent!.trim() !== "") {
                HTML.beforeEnd(gameNameNode,
                    `<a href="https://store.steampowered.com/app/${appid}/" target="_blank">
                        <span data-tooltip-text="${L(__viewInStore)}">${n.textContent}</span>
                    </a>`);

                n.remove();
                break;
            }
        }
    }
}
