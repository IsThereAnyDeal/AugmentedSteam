import "./FMediaExpander.css";
import self_ from "./FMediaExpander.svelte";
import type CSharedFiles from "@Content/Features/Community/SharedFiles/CSharedFiles";
import Feature from "@Content/Modules/Context/Feature";
import LocalStorage from "@Core/Storage/LocalStorage";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import type CApp from "@Content/Features/Store/App/CApp";
import {MountTargetError} from "@Core/Errors/Errors";
import {mount} from "svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FMediaExpander extends Feature<CApp|CSharedFiles> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        const details = document.querySelector<HTMLElement>("#game_highlights .rightcol, .workshop_item_header .col_right");
        if (details === null) {
            return;
        }

        const target = document.querySelector<HTMLElement>("#highlight_player_area");
        if (!target) {
            throw new MountTargetError();
        }

        const expand: boolean = (await LocalStorage.get("expand_slider")) ?? false;

        mount(self_, {
            target,
            props: {
                expanded: expand,
                ontoggle: (expand: boolean) => this.#toggleView(details, expand)
            }
        });

        details.classList.add("as-side-details");

        if (expand) {
            this.#toggleView(details, true);
        }
    }

    #toggleView(details: HTMLElement, expand: boolean): void {
        LocalStorage.set("expand_slider", expand);

        for (const node of document.querySelectorAll("#game_highlights, .workshop_item_header, .as-side-details")) {
            node.classList.toggle("es_expanded", expand);
        }

        details.addEventListener("transitionend", () => {
            details.classList.toggle("panel", expand);

            if (expand) {
                document.querySelector(".sidebar")
                    ?.insertAdjacentElement("afterbegin", details);
            } else {
                document.querySelector(".highlight_ctn")
                    ?.insertAdjacentElement("afterend", details);
            }

            details.addEventListener("transitionend", () => {
                DOMHelper.insertScript("scriptlets/Common/mediaExpander_workshop.js");
            }, {"once": true});

            /*
             * The transitionend event might not get fired when a transition is triggered immediately after appending it to the DOM
             * (which happens here).
             * This mostly happens when the page is still loading, I assume there is a race condition with the rendering calls.
             * https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions/Using_CSS_transitions#javascript_examples
             */
            setTimeout(() => { details.style.opacity = ""; }, 0);
        }, {"once": true});

        details.style.opacity = "0";
    }
}
