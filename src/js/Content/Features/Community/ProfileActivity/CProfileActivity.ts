import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import EarlyAccessUtils from "@Content/Modules/EarlyAccess/EarlyAccessUtils";
import SpamComments from "@Content/Modules/Community/SpamComments";
import Context, {type ContextParams} from "@Content/Modules/Context/Context";
import {bootstrapLegacy, features} from "@Content/bootstrap";
import commonFeatures from "@Content/Features/Common/_commonFeatures";
import communityFeatures from "@Content/Features/Community/communityFeatures";
import FHighlightFriendsActivity from "@Content/Features/Community/ProfileActivity/FHighlightFriendsActivity";
import FEarlyAccessProfile from "@Content/Features/Community/ProfileActivity/FEarlyAccessProfile";
import FAchievementLink from "@Content/Features/Community/ProfileActivity/FAchievementLink";
import FReplaceCommunityHubLinks from "@Content/Features/Community/ProfileActivity/FReplaceCommunityHubLinks";
import FToggleComments from "@Content/Features/Community/ProfileActivity/FToggleComments";
import FPatchBlotterFunc from "@Content/Features/Community/ProfileActivity/FPatchBlotterFunc";

export default class CProfileActivity extends Context {

    public readonly onContent: ASEventHandler<HTMLElement> = new ASEventHandler<HTMLElement>();

    constructor(params: ContextParams) {
        super(params);

        // Process newly added activity entries
        new MutationObserver(mutations => {
            for (const {addedNodes} of mutations) {
                const node = addedNodes[0];
                if (!node || !(node instanceof HTMLElement)) {
                    return;
                }
                this.onContent.dispatch(node);
                // SpamComments.handleAllCommentThreads(node);
            }
        }).observe(
            document.querySelector("#blotter_content")!,
            {"childList": true}
        );
    }
}


/**
 * @contentScript
 * @match *://steamcommunity.com/(id|profiles)/*\/home
 * @match *://steamcommunity.com/(id|profiles)/*\/myactivity
 * @match *://steamcommunity.com/(id|profiles)/*\/friendactivitydetail/*
 * @match *://steamcommunity.com/(id|profiles)/*\/status/*
 */
export async function run(): Promise<void> {
    const params = await bootstrapLegacy();

    const context = new CProfileActivity(params);

    await features(context, [
        ...commonFeatures(),
        ...communityFeatures(),
        FHighlightFriendsActivity,
        FEarlyAccessProfile,
        FAchievementLink,
        FReplaceCommunityHubLinks,
        FToggleComments,
        FPatchBlotterFunc,
    ]);
}