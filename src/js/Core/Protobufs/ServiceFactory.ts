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
            : `https://steamcommunity.com/um/${service}/${method}`
    );
}

function getRequestParams(method: string, url: URL,  requestData: Uint8Array): {body?: BodyInit, headers: HeadersInit } {
    let body: BodyInit|undefined = undefined;
    let headers: HeadersInit = {};
    if (method === "POST") {
        headers['Content-Type'] = "application/octet-stream";
        body = requestData as BodyInit;
    } else {
        url.searchParams.set("input_protobuf_encoded", base64.encode(requestData, 0 , requestData.length));
    }

    return { body, headers }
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

        if (origin === EOrigin.Community) {
            url.searchParams.set("access_token", await user.getWebApiToken());
            url.searchParams.set("origin", origin);
        }

        const queryMethod: string = /^set|^GetAchievementsProgress/i.test(method.name) ? "POST" : "GET";
        const {body, headers} = getRequestParams(queryMethod, url, requestData);

        const response = await fetch(url, {
            method: queryMethod,
            body,
            headers
        });
        const buffer = new Uint8Array(await response.arrayBuffer());

        callback(null, (Array.from(buffer) as unknown) as Uint8Array);
    });
}

function QuestService(user: UserInterface, origin: EOrigin = EOrigin.Store): Quest {
    return new Quest(async (method, requestData, callback) => {
        const url = getServiceUrl("Quest", method.name, origin);

        if (origin === EOrigin.Community) {
            url.searchParams.set("access_token", await user.getWebApiToken());
            url.searchParams.set("origin", origin);
        }

        const queryMethod = /^set/i.test(method.name) ? "POST" : "GET";
        const {body, headers} = getRequestParams(queryMethod, url, requestData);

        const response = await fetch(url, {
            method: queryMethod,
            body,
            headers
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