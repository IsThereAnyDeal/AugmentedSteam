import FBrowseWorkshops from "./FBrowseWorkshops";
import {bootstrapLegacy, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import Context from "@Content/Modules/Context/Context";

export default class CWorkshop extends Context {}


/**
 * @contentScript
 * @match *://steamcommunity.com/sharedfiles[/][?*]$
 * @match *://steamcommunity.com/workshop[/][?*]$
 */
export async function run(): Promise<void> {
    const params = await bootstrapLegacy();
    const context = new CWorkshop(params);

    await features(context, [
        ...commonFeatures(),
        FBrowseWorkshops
    ]);
}
