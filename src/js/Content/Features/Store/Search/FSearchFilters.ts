import self_ from "./FSearchFilters.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CSearch from "@Content/Features/Store/Search/CSearch";
import DOMHelper from "@Content/Modules/DOM/DOMHelper";
import {MountTargetError} from "@Core/Errors/Errors";
import {mount} from "svelte";
import "./FSearchFilters.css";
import Settings from "@Core/Storage/Settings.svelte";

export type FilterFn = (row: HTMLElement) => boolean;
export type RegisterFilterFn = (enabled: boolean, fn: FilterFn) => void;

export default class FSearchFilters extends Feature<CSearch> {

    #filters: Set<FilterFn> = new Set<FilterFn>();

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_store;
    }

    override async apply(): Promise<void> {
        const collapseName = "augmented_steam";

        const rightColNode = document.querySelector("#advsearchform .rightcol");
        if (!rightColNode) {
            throw new MountTargetError();
        }

        const searchResultsParent = document.querySelector("#search_results");
        if (!searchResultsParent) {
            throw new MountTargetError();
        }

        mount(self_, {
            target: rightColNode,
            anchor: rightColNode.firstElementChild ?? undefined,
            props: {
                collapseName,
                register: (enabled: boolean, filter: FilterFn): void => this.#onFilterChange(enabled, filter)
            }
        });

        this.context.onMutation.subscribe(() => this.#filter(), true);

        // Honor the stored collapse preference unless a filter is already active.
        DOMHelper.insertScript("scriptlets/Store/Search/addCollapseHandlers.js", {
            collapseName,
            shouldCollapse: this.#filters.size === 0
        });
    }

    #onFilterChange(enabled: boolean, filter: FilterFn): void {
        if (enabled) {
            this.#filters.add(filter);
        } else {
            this.#filters.delete(filter);
        }

        this.#reset();
        this.#filter();
    }

    #reset(): void {
        const rows = document.querySelectorAll("a.search_result_row.as-filtered");
        for (const row of rows) {
            row.classList.remove("as-filtered", "as-hide");
        }
    }

    #filter(): void {
        const rows = document.querySelectorAll<HTMLElement>("a.search_result_row:not(.as-filtered)");

        for (const row of rows) {
            row.classList.add("as-filtered");

            for (const filter of this.#filters) {
                const passes = filter(row);
                if (!passes) {
                    row.classList.add("as-hide");
                    break;
                }
            }
        }
    }
}
