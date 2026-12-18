import CTradeOffer from "@Content/Features/Community/TradeOffer/CTradeOffer";
import Feature from "@Content/Modules/Context/Feature";
import ASEventHandler from "@Content/Modules/Events/ASEventHandler";
import {MountTargetError} from "@Core/Errors/Errors";
import {mount} from "svelte";
import ItemCount from "@Content/Features/Community/TradeOffer/Components/ItemCount.svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FCountTradeItems extends Feature<CTradeOffer> {

    readonly #updateListener: ASEventHandler<{your: number, their: number}>;

    constructor(context: CTradeOffer) {
        super(context);
        this.#updateListener = new ASEventHandler({your: 0, their: 0});
    }

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
    }

    override async apply(): Promise<void> {
        const yourSlotsNode = document.querySelector("#your_slots");
        const theirSlotsNode = document.querySelector("#their_slots");

        if (!yourSlotsNode || !theirSlotsNode) {
            throw new MountTargetError();
        }

        mount(ItemCount, {
            target: yourSlotsNode.parentElement!.parentElement!,
            anchor: yourSlotsNode.parentElement!.nextElementSibling ?? undefined,
            props: {
                mine: true,
                onupdate: this.#updateListener
            }
        });

        mount(ItemCount, {
            target: theirSlotsNode.parentElement!.parentElement!,
            anchor: theirSlotsNode.parentElement!.nextElementSibling ?? undefined,
            props: {
                mine: false,
                onupdate: this.#updateListener
            }
        });

        new MutationObserver(mutations => {
            for (const mutation of mutations) {
                for (const node of mutation.addedNodes as NodeListOf<HTMLElement>) {
                    if (!node.classList || !node.classList.contains("item")) { continue; }

                    const your: number = document.querySelectorAll("#your_slots .has_item").length;
                    const their: number = document.querySelectorAll("#their_slots .has_item").length;
                    this.#updateListener.dispatch({your, their});
                }
            }
        }).observe(document, {
            subtree: true,
            childList: true
        });
    }
}
