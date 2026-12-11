import Background from "@Core/Background";
import {EAction} from "@Background/EAction";
import type {ItemCountsResponse} from "@Background/Modules/Inventory/_types";

export default class InventoryApiFacade {

    static getItemCounts(hashes: string[]): Promise<ItemCountsResponse> {
        return Background.send(EAction.Inventory_GetItemCounts, {hashes});
    }
}
