import CApp from "../App/App/CApp";
import {bootstrapLegacy, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import FMediaExpander from "@Content/Features/Community/SharedFiles/FMediaExpander";
import FCollectionSort from "@Content/Features/Community/Workshop/FCollectionSort";

export default class CSharedFiles extends CApp {}


/**
 * @contentScript
 * @match *://steamcommunity.com/sharedfiles/filedetails[/*]
 * @match *://steamcommunity.com/workshop/filedetails[/*]
 */
export async function run(): Promise<void> {
    const params = await bootstrapLegacy();
    const context = new CSharedFiles(params);

    // Don't apply features if there's an error message (e.g. private or non-existent items)
    const errorPage = document.getElementById("message") !== null;

    await features(context, [
        ...commonFeatures(),
        ...(errorPage
            ? []
            : [
                FMediaExpander,
                FCollectionSort
        ])
    ]);
}
