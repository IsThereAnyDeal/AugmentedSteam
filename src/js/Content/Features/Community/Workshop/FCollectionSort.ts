import self_ from "./FCollectionSort.svelte";
import type Context from "@Content/Modules/Context/Context";
import Feature from "@Content/Modules/Context/Feature";
import {type SortConfig, ESortCriteria} from "@Content/Features/Community/Workshop/CollectionSort/_types";
import { mount } from "svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FCollectionSort extends Feature<Context> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {

        const container = document.querySelector<HTMLElement>(".collectionChildren");
        if (!container?.parentElement) {
            this.message("No items to sort found");
            return;
        }

        const items: HTMLElement[] = Array.from(container.querySelectorAll<HTMLElement>(".collectionItem"));
        if (items.length <= 1) {
            this.message("No items to sort found");
            return;
        }

        mount(self_, {
            target: container.parentElement,
            anchor: container,
            props: {
                handler: (config: SortConfig) => this.#sort(container, items, config)
            }
        });
    }

    #sort(container: HTMLElement, items: HTMLElement[], config: SortConfig): void {
        const sortedItems = [...items];

        if (config.size !== 0) {
            const sortConfig = new Map(config.entries());

            // sort criteria in defined order
            const criteria = [
                ESortCriteria.Subscription,
                ESortCriteria.Rating,
                ESortCriteria.Title,
                ESortCriteria.Author,
            ].filter(c => sortConfig.has(c));

            // sort by title implicitly as last criterion if not set explicitly
            if (!sortConfig.has(ESortCriteria.Title)) {
                criteria.push(ESortCriteria.Title);
                sortConfig.set(ESortCriteria.Title, 1);
            }

            sortedItems.sort((a, b) => this.#compareItems(a, b, criteria, sortConfig));
        }

        // Reorder DOM elements
        sortedItems.forEach(item => {
            container.appendChild(item);
            const scriptTag = item.nextElementSibling;
            if (scriptTag && scriptTag.tagName === 'SCRIPT') {
                container.appendChild(scriptTag);
            }
        });
    }

    #compareItems(a: HTMLElement, b: HTMLElement, criteria: ESortCriteria[], config: SortConfig): number {
        for (const by of criteria) {
            const dir = config.get(by) ?? null;
            if (!dir) {
                continue;
            }

            let result = 0;
            switch (by) {
                case ESortCriteria.Subscription:
                    const isSubscribedA = a.querySelector(".subscriptionControls .subscribe.toggled") !== null;
                    const isSubscribedB = b.querySelector(".subscriptionControls .subscribe.toggled") !== null;

                    if (isSubscribedA === isSubscribedB) {
                        result = 0;
                    } else {
                        result = isSubscribedA ? 1 : -1;
                    }
                    break;
                case ESortCriteria.Rating:
                    result = this.#getRating(a) - this.#getRating(b);
                    break;
                case ESortCriteria.Title:
                    result = this.#getTitle(a).localeCompare(this.#getTitle(b));
                    break;
                case ESortCriteria.Author:
                    result = this.#getAuthor(a).localeCompare(this.#getAuthor(b));
                    break;
            }

            if (result !== 0) {
                return result * dir;
            }
        }
        return 0;
    }

    #getRating(item: HTMLElement): number {
        const ratingImg = item.querySelector('.fileRating') as HTMLImageElement | null;
        if (!ratingImg) { return 0; }

        const src = ratingImg.src;
        if (src.includes('not-yet')) { return 0; }

        const match = src.match(/(\d)-star\.png/);
        return match && match[1] ? parseInt(match[1], 10) : 0;
    }

    #getTitle(item: HTMLElement): string {
        return item.querySelector('.workshopItemTitle')?.textContent?.trim().toLowerCase() || '';
    }

    #getAuthor(item: HTMLElement): string {
        return item.querySelector('.workshopItemAuthorName a')?.textContent?.trim().toLowerCase() || 'zzzzzz';
    }
}
