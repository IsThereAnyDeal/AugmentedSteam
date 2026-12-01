import self_ from "./FWishlistProfileLink.svelte";
import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Options/Data/Settings";
import {mount} from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";
import ServiceFactory, {EOrigin} from "@Protobufs/ServiceFactory";
import Long from "long";

export default class FWishlistProfileLink extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.show_wishlist_link;
    }

    override async apply(): Promise<string|null> {
        if (this.context.isPrivateProfile || this.context.steamId === null) {
            return "Private or unknown profile";
        }

        const node = document.querySelector(".profile_item_links .profile_count_link");
        if (!node) {
            throw new MountTargetError();
        }

        const steamid = this.context.user.steamIdLong;

        let count: Promise<string|null> = Promise.resolve(null);
        if (Settings.show_wishlist_count) {
            count = (async () => {
                // Check for wishlist stats in the game collector showcase
                const valueNode = document.querySelector('.gamecollector_showcase .showcase_stat[href$="/wishlist/"] .value');
                if (valueNode !== null) {
                    return valueNode.textContent!.trim();
                }

                const response = await ServiceFactory.WishlistService(this.context.user, EOrigin.Community)
                    .getWishlistItemCount({steamid});

                // Don't show if count is 0
                if (response.count) {
                    const formatter = new Intl.NumberFormat(document.documentElement.lang || navigator.language);
                    return formatter.format(response.count);
                }
                return null;
            })();
        }


        mount(self_, {
            target: node.parentElement!,
            anchor: node.nextElementSibling!,
            props: { count }
        });
        return null;
    }
}
