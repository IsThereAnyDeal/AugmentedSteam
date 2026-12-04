import FReviewSort from "./FReviewSort";
import {bootstrapLegacy, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import Context from "@Content/Modules/Context/Context";

export default class CRecommended extends Context {}


/**
 * @contentScript
 * @match *://steamcommunity.com/(id|profiles)/*\/recommended
 * @match *://steamcommunity.com/(id|profiles)/*\/reviews
 */
export async function run(): Promise<void> {
    const params = await bootstrapLegacy();
    const context = new CRecommended(params);

    await features(context, [
        ...commonFeatures(),
        FReviewSort
    ]);
}
