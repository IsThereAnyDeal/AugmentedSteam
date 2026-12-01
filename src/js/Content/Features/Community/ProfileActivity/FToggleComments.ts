import self_ from "./FToggleComments.svelte";
import type CProfileActivity from "@Content/Features/Community/ProfileActivity/CProfileActivity";
import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Options/Data/Settings";
import {mount} from "svelte";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";

export default class FToggleComments extends Feature<CProfileActivity> {

    readonly #onSettingsChanges: ASEventHandler;

    constructor(context: CProfileActivity) {
        super(context);
        this.#onSettingsChanges = new ASEventHandler();
    }

    override async isEnabled(): Promise<boolean> {
        // FIXME setting
        return true;
    }

    override async apply(): Promise<string|null> {
        this.#callback();
        this.context.onContent.subscribe(e => this.#callback(e.data));
        return null;
    }

    #callback(parent: Document|HTMLElement = document) {

        const nodes = parent.querySelectorAll(".blotter_userstatus[id^=group_announcement]");
        const hide = Settings.hideannouncementcomments;

        for (const node of nodes) {
            const commentArea = node.querySelector<HTMLElement>(".commentthread_area");
            if (!commentArea) {
                continue;
            }

            if (!commentArea.dataset.asComments) {
                commentArea.dataset.asComments = "1";

                const target = node.querySelector(".blotter_viewallcomments_container");
                if (target) {
                    mount(self_, {
                        target,
                        props: {
                            settingsChangeEventHandler: this.#onSettingsChanges,
                            ontoggle: (show: boolean) => {
                                this.#toggleComments(commentArea, !show);
                            }
                        }
                    });
                }
            }

            if (hide) {
                this.#toggleComments(commentArea, hide);
            }
        }
    }

    #toggleComments(commentArea: HTMLElement, hide: boolean): void {
        commentArea.style.display = hide ? "none" : "";
    }
}
