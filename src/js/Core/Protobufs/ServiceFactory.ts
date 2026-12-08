import base64 = util.base64;
import type UserInterface from "@Core/User/UserInterface";
import {Player, Quest, StoreBrowse, Wishlist} from "@Protobufs/Compiled/proto.bundle";
import {util} from "protobufjs";

export const enum EOrigin {
    Store = "https://store.steampowered.com",
    Community = "https://steamcommunity.com"
}

function getServiceUrl(service: string, method: string, origin: EOrigin): URL {
    return new URL(
        origin === EOrigin.Store
            ? `https://store.steampowered.com/um/${service}/${method}`
            : `https://api.steampowered.com/I${service}Service/${method}/v1`
    );
}

function WishlistService(user: UserInterface, origin: EOrigin = EOrigin.Store): Wishlist {
    return new Wishlist(async (method, requestData, callback) => {
        const url = getServiceUrl("Wishlist", method.name, origin);

        url.searchParams.set("input_protobuf_encoded", base64.encode(requestData, 0 , requestData.length));
        if (origin === EOrigin.Community && method.name !== "GetWishlistItemCount") {
            url.searchParams.set("access_token", await user.getWebApiToken());
            url.searchParams.set("origin", origin);
        }

        const response = await fetch(url, {
            method: {
                "RemoveFromWishlist": "POST"
            }[method.name] ?? "GET"
        });
        const buffer = new Uint8Array(await response.arrayBuffer());

        callback(null, (Array.from(buffer) as unknown) as Uint8Array);
    });
}

function StoreBrowseService(user: UserInterface, origin: EOrigin = EOrigin.Store): StoreBrowse {
    return new StoreBrowse(async (method, requestData, callback) => {
        const url = getServiceUrl("StoreBrowse", method.name, origin);
        url.searchParams.set("input_protobuf_encoded", base64.encode(requestData, 0 , requestData.length));

        if (origin === EOrigin.Community) {
            url.searchParams.set("access_token", await user.getWebApiToken());
            url.searchParams.set("origin", origin);
        }

        const response = await fetch(url);
        const buffer = new Uint8Array(await response.arrayBuffer());

        callback(null, (Array.from(buffer) as unknown) as Uint8Array);
    });
}

function PlayerService(user: UserInterface, origin: EOrigin = EOrigin.Store): Player {
    return new Player(async (method, requestData, callback) => {
        const url = getServiceUrl("Player", method.name, origin);
        url.searchParams.set("input_protobuf_encoded", base64.encode(requestData, 0 , requestData.length));

        if (origin === EOrigin.Community) {
            url.searchParams.set("access_token", await user.getWebApiToken());
            url.searchParams.set("origin", origin);
        }

        const response = await fetch(url, {
            method: /^set|^GetAchievementsProgress/i.test(method.name) ? "POST" : "GET"
        });
        const buffer = new Uint8Array(await response.arrayBuffer());

        callback(null, (Array.from(buffer) as unknown) as Uint8Array);
    });
}

function QuestService(user: UserInterface, origin: EOrigin = EOrigin.Store): Quest {
    return new Quest(async (method, requestData, callback) => {
        const url = getServiceUrl("Quest", method.name, origin);
        url.searchParams.set("input_protobuf_encoded", base64.encode(requestData, 0 , requestData.length));

        if (origin === EOrigin.Community) {
            url.searchParams.set("access_token", await user.getWebApiToken());
            url.searchParams.set("origin", origin);
        }

        const response = await fetch(url, {
            method: /^set/i.test(method.name) ? "POST" : "GET"
        });
        const buffer = new Uint8Array(await response.arrayBuffer());

        callback(null, (Array.from(buffer) as unknown) as Uint8Array);
    });
}

export default {
    WishlistService,
    StoreBrowseService,
    PlayerService,
    QuestService
};