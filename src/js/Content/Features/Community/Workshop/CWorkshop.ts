import CCommunityBase from "../CCommunityBase";
import FBrowseWorkshops from "./FBrowseWorkshops";
import {bootstrapLegacy, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";

export default class CWorkshop extends CCommunityBase {}


/**
 * @contentScript
 * @match *://steamcommunity.com/sharedfiles
 * @match *://steamcommunity.com/workshop
 */
export async function run(): Promise<void> {
    const params = await bootstrapLegacy();
    const context = new CWorkshop(params);

    await features(context, [
        ...commonFeatures(),
        FBrowseWorkshops
    ]);
}
