import IndexedDB from "@Background/Db/IndexedDB";
import Api from "@Background/Modules/Api";
import type MessageHandlerInterface from "@Background/MessageHandlerInterface";
import {
    ContextId,
    type ItemCountsResponse,
    type InventoryData,
    type InventoryResponse
} from "@Background/Modules/Inventory/_types";
import {EAction} from "@Background/EAction";
import LocalStorage from "@Core/Storage/LocalStorage";
import Errors from "@Core/Errors/Errors";
import {Unrecognized} from "@Background/background";


export default class InventoryApi extends Api implements MessageHandlerInterface {

    constructor() {
        super("https://steamcommunity.com/");
    }

    private async loadInventory(contextId: number) {
        const login = await LocalStorage.get("login");

        if (!login || !login.steamId) {
            console.warn("Must be signed in to access Inventory");
            return null;
        }

        let data: InventoryData|null = null;

        let url = new URL(`/inventory/${login.steamId}/753/${contextId}`, "https://steamcommunity.com/");
        url.searchParams.set("l", "english");
        url.searchParams.set("count", "2000");

        let hasMoreItems = false;
        do {
            hasMoreItems = false;

            let response = await fetch(url, {credentials: "include"});

            if (!response.ok) {
                if (response.status === 403) {
                    throw new Errors.LoginError("community");
                }

                throw new Errors.HTTPError(response.status, response.statusText);
            }

            let result: InventoryResponse = await response.json();

            if (result && result.success) {
                if (!data) {
                    data = {
                        "assets": [],
                        "descriptions": []
                    };
                }
                if (result.assets) {
                    data.assets.push(...result.assets);
                }
                if (result.descriptions) {
                    data.descriptions.push(...result.descriptions);
                }

                if (result.last_assetid) {
                    url.searchParams.set("start_assetid", result.last_assetid);
                }

                if (result.more_items) {
                    hasMoreItems = true;
                }
            }
        } while (hasMoreItems);

        if (!data) {
            throw new Error(`Could not retrieve Inventory 753/${contextId}`);
        }

        return data;
    }

    private async fetchItems() {
        const data = await this.loadInventory(ContextId.CommunityItems);
        if (!data) {
            return null;
        }

        const hashByClass: Map<string, string> = new Map();
        for (const item of data.descriptions) {
            hashByClass.set(`${item.classid}_${item.instanceid}`, item.market_hash_name);
        }

        const counts: Map<string, number> = new Map();
        for (const asset of data.assets) {
            const hash = hashByClass.get(`${asset.classid}_${asset.instanceid}`);
            if (hash) {
                counts.set(hash, (counts.get(hash) ?? 0) + (Number(asset.amount) || 1));
            }
        }

        return counts;
    }

    private async getItemCounts(hashes: string[]): Promise<ItemCountsResponse> {
        const isExpired = await IndexedDB.isStoreExpired("items");
        if (isExpired) {
            let data = await this.fetchItems();
            if (data === null) {
                await IndexedDB.clear("items");
            } else {
                await IndexedDB.replaceAll("items", Array.from(data.entries()));
                await IndexedDB.setStoreExpiry("items", 60*60);
            }
        }

        return Object.fromEntries(await Promise.all(hashes.map(async hash => {
            const value = await IndexedDB.get("items", hash);
            // entries cached by a previous version only mark that the item is owned
            return [hash, typeof value === "number" ? value : (value === undefined ? 0 : 1)];
        })));
    }

    handle(message: any): typeof Unrecognized|Promise<any> {

        switch(message.action) {
            case EAction.Inventory_GetItemCounts:
                return this.getItemCounts(message.params.hashes);
        }

        return Unrecognized;
    }
}
