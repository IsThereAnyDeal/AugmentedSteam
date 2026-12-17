import Feature from "@Content/Modules/Context/Feature";
import type CFriendsAndGroups from "@Content/Features/Community/FriendsAndGroups/CFriendsAndGroups";
import Settings from "@Core/Storage/Settings.svelte";
import "./FFriendsAppendNickname.css";
import ServiceFactory, {EOrigin} from "@Protobufs/ServiceFactory";
import Long from "long";

export default class FFriendsAppendNickname extends Feature<CFriendsAndGroups> {

    // Apply this feature on all profiles to support common friends
    override async isEnabled(): Promise<boolean> {
        return Settings.friends_append_nickname;
    }

    override async apply(): Promise<void> {
        if (this.context.user.isSignedIn) {
            this.context.onSubpageNav.subscribe(() => this.callback(), true);
            this.handleMiniProfile();
        }
    }

    private async callback(): Promise<void> {
        if (!document.getElementById("friends_list")) {
            return;
        }

        const nicknamedFriends: NodeListOf<HTMLElement> = document.querySelectorAll(".player_nickname_hint");
        if (nicknamedFriends.length === 0) { return; }

        const steamidMap: Map<string, HTMLElement> = new Map();
        for (const node of nicknamedFriends) {
            const steamid = node.closest<HTMLElement>("[data-steamid]")!.dataset.steamid!;
            steamidMap.set(steamid, node);
        }

        const player = ServiceFactory.PlayerService(this.context.user, EOrigin.Community);
        const chunkSize = 99; // Max 100

        const steamids: Long[] = [...steamidMap.keys()].map(id => Long.fromString(id));
        while (steamids.length > 0) {
            const chunk: Long[] = steamids.splice(0, chunkSize);

            try {
                const response = await player.getPlayerLinkDetails({
                    steamids: chunk
                });
                for (const account of response.accounts) {
                    if (!account.publicData) {
                        this.message("Didn't find account");
                        continue;
                    }
                    const {steamid, personaName} = account.publicData;
                    if (!steamid || !personaName) {
                        continue;
                    }

                    const steamIdStr = Long.fromValue(steamid).toString();
                    const node = steamidMap.get(steamIdStr)!;

                    const nickname = node.previousSibling!.textContent!.trim();

                    node.parentElement!.querySelector("br")?.remove();
                    node.after(...node.children); // Fix last online text styles
                    node.previousSibling!.textContent = personaName;
                    node.textContent = nickname;
                    node.closest(".friend_block_content")!.classList.add("has-note");
                }
            } catch(e) {
                console.error(e);
            }
        }
    }

    private handleMiniProfile(): void {
        const miniProfileNode = document.querySelector(".miniprofile_hover");
        if (!miniProfileNode) {
            return;
        }

        const observer = new MutationObserver(() => {
            const parent = miniProfileNode.querySelector(".player_content");
            if (!parent) {
                return;
            }

            const personaNode = parent.querySelector<HTMLElement>(".persona")!;

            /*
             * It seems like Steam is caching entire built profile somwehow, so we only need to swap
             */
            if (personaNode.dataset.swapped) {
                return;
            }

            const secondaryNode = parent.querySelector<HTMLElement>(".secondaryname");
            if (!secondaryNode) {
                return;
            }

            const personaName = personaNode.textContent ?? "";
            const secondaryName = secondaryNode.textContent ?? "";

            observer.disconnect();

            secondaryNode.textContent = personaName;
            personaNode.textContent = secondaryName.substring(1, secondaryName.length-1);
            personaNode.dataset.swapped = "1";

            observer.observe(miniProfileNode, {
                childList: true,
                subtree: true
            })
        });
        observer.observe(miniProfileNode, {
            childList: true,
            subtree: true
        });
    }
}
