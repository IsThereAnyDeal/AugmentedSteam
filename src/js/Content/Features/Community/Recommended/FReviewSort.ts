import TimeUtils from "@Core/Utils/TimeUtils";
import {
    __awards,
    __date,
    __funny,
    __helpful,
    __length,
    __playtime,
    __processing,
    __rating,
    __visibility,
    __wait,
} from "@Strings/_strings";
import {L} from "@Core/Localization/Localization";
import Feature from "@Content/Modules/Context/Feature";
import type CRecommended from "@Content/Features/Community/Recommended/CRecommended";
import SortBox from "@Content/Modules/Widgets/SortBox.svelte";
import SteamCommunityApiFacade from "@Content/Facades/SteamCommunityApiFacade";
import type {TReview} from "@Background/Modules/Community/_types";
import HTML from "@Core/Html/Html";
import BlockingWaitDialog from "@Core/Modals/BlockingWaitDialog";
import {mount} from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";
import Settings from "@Core/Storage/Settings.svelte";

export default class FReviewSort extends Feature<CRecommended> {

    #reviewCount: number = 0;
    #path: string = "";
    #curPage: number = 0;
    #pageCount: number = 10;
    #pages: number = 0;
    #reviews: TReview[]|undefined = undefined;

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        // Total number of reviews. Passed to background script for fetching reviews.
        this.#reviewCount = Number(document.querySelector<HTMLElement>("#rightContents .review_stat .giantNumber")?.textContent?.trim());
        if (this.#reviewCount <= 1) {
            return;
        }

        // Current profile path. Passed to background script for fetching reviews.
        this.#path = window.location.pathname.match(/\/((?:id|profiles)\/.+?)\//)![1]!;

        // Current page. Used to calculate the portion of reviews to show after sorting.
        this.#curPage = Number(new URLSearchParams(window.location.search).get("p") ?? 1);

        // Max reviews displayed per page.
        this.#pageCount = 10;

        // Number of pages. Passed to background script for fetching reviews.
        this.#pages = Math.ceil(this.#reviewCount / this.#pageCount);

        const anchor = document.querySelector<HTMLElement>("#leftContents > h1");
        if (!anchor) {
            throw new MountTargetError();
        }

        mount(SortBox, {
            target: anchor.parentElement!,
            anchor,
            props: {
                name: "reviews",
                options: [
                    ["default", L(__date)],
                    ["rating", L(__rating)],
                    ["helpful", L(__helpful)],
                    ["funny", L(__funny)],
                    ["length", L(__length)],
                    ["visibility", L(__visibility)],
                    ["playtime", L(__playtime)],
                    ["awards", L(__awards)],
                ],
                value: "default_ASC",
                onchange: (_value: string, key: string, direction: number) => {
                    this.#sortReviews(key, direction < 0);
                }
            }
        });
    }

    async #sortReviews(sortBy: string, reversed: boolean): Promise<void> {

        if (!this.#reviews) {
            const waitDialog = new BlockingWaitDialog(L(__processing), () => L(__wait));
            await waitDialog.update();

            try {
                this.#reviews = await SteamCommunityApiFacade.getReviews(this.#path, this.#pages);
            } finally {
                // Delay half a second to avoid dialog flicker when grabbing cache
                await TimeUtils.timer(500);
                waitDialog.dismiss();
            }
        }

        for (const node of document.querySelectorAll(".review_box, .review_developer_response_container")) {
            node.remove();
        }

        const sortedReviews: TReview[] = this.#reviews!.slice().sort((a: TReview, b: TReview): number => {
            switch (sortBy) {
                case "rating":
                case "helpful":
                case "funny":
                case "length":
                case "visibility":
                case "playtime":
                case "awards":
                    return b[sortBy] - a[sortBy];
                case "default":
                    return a[sortBy] - b[sortBy];
                default:
                    this.logError(
                        new Error("Invalid sorting criteria"),
                        "Can't sort reviews by criteria '%s'",
                        sortBy,
                    );
                    return 0;
            }
        });

        if (reversed) {
            sortedReviews.reverse();
        }

        const displayedReviews: TReview[] = sortedReviews.slice(this.#pageCount * (this.#curPage - 1), this.#pageCount * this.#curPage);

        const footer = document.querySelector("#leftContents > .workshopBrowsePaging:last-child");
        for (const {node} of displayedReviews) {
            HTML.beforeBegin(footer, node);
        }

        // Add back sanitized event handlers
        const loggedIn = this.context.user.isSignedIn ? 1 : 0;
        const loginURL = encodeURIComponent(`https://steamcommunity.com/login/home/?goto=${this.#path}/recommended/?insideModal=0`);
        const ids = displayedReviews.map(review => review.id);
        document.querySelectorAll(".review_box").forEach((node, i) => {
            const id = ids[i];

            for (const award of node.querySelectorAll<HTMLElement>(".review_award")) {
                // More button shows up after 3 awards
                if (award.classList.contains("more_btn")) {
                    award.setAttribute("onclick", "UserReview_ShowMoreAwards(this);");
                } else {
                    const selected = award.dataset.tooltipHtml!.match(/animated\/(\d+)\.png/)![1];
                    award.setAttribute("onclick", `UserReview_Award(${loggedIn}, "${loginURL}", "${id}", OnUserReviewAward, ${selected});`);
                }
            }

            // Only exists when the requested profile is yours
            const containers = node.querySelectorAll(".dselect_container");

            if (containers.length > 0) {
                for (const container of containers) {
                    const type = container.id.startsWith("ReviewVisibility") ? "Visibility" : "Language";
                    const arg = `Review${type}${id}`;
                    const input = container.querySelector<HTMLInputElement>("input")!;
                    const trigger = container.querySelector<HTMLElement>(".trigger")!;
                    const selections = container.querySelectorAll(".dropcontainer a");

                    input.setAttribute("onchange", `OnReview${type}Change("${id}", "${arg}");`);

                    trigger.setAttribute("href", "javascript:DSelectNoop();");
                    trigger.setAttribute("onfocus", `DSelectOnFocus("${arg}");`);
                    trigger.setAttribute("onblur", `DSelectOnBlur("${arg}");`);
                    trigger.setAttribute("onclick", `DSelectOnTriggerClick("${arg}");`);

                    selections.forEach((selection, selIndex) => {
                        selection.setAttribute("href", "javascript:DSelectNoop();");
                        selection.setAttribute("onmouseover", `DHighlightItem("${arg}", ${selIndex}, false);`);
                        selection.setAttribute("onclick", `DHighlightItem("${arg}", ${selIndex}, true);`);
                    });
                }

            // Otherwise you have buttons to vote for and award the review
            } else {
                const [upvote, downvote, funny, award] = node.querySelectorAll<HTMLElement>(".control_block > .btn_small_thin");

                for (const btn of [upvote, downvote, funny]) {
                    btn!.setAttribute("href", "javascript:void(0)");
                }

                upvote!.setAttribute("onclick", `UserReviewVoteUp(${loggedIn}, "${loginURL}", "${id}");`);
                downvote!.setAttribute("onclick", `UserReviewVoteDown(${loggedIn}, "${loginURL}", "${id}");`);
                funny!.setAttribute("onclick", `UserReviewVoteTag(${loggedIn}, "${loginURL}", "${id}");`);
                award!.setAttribute("onclick", `UserReview_Award(${loggedIn}, "${loginURL}", "${id}", OnUserReviewAward);`);
            }
        });
    }
}
