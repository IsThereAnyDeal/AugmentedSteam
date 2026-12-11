import {mount, unmount} from "svelte";
import BlockingWaitModal from "./Contained/BlockingWaitModal.svelte";

export default class BlockingWaitDialog {

    readonly #title: string;
    readonly #statusFn: () => string|string[];
    #modalComponent: BlockingWaitModal | undefined;

    constructor(
        title: string,
        statusFn: () => string|string[]
    ) {
        this.#title = title;
        this.#statusFn = statusFn;
    }

    async update(): Promise<void> {
        if (!this.#modalComponent) {
            this.#modalComponent = mount(BlockingWaitModal, {
                target: document.body,
                props: {
                    title: this.#title,
                    statusFn: this.#statusFn
                }
            }) as BlockingWaitModal;
        }
        this.#modalComponent?.update();
    }

    dismiss(): void {
        if (this.#modalComponent) {
            unmount(this.#modalComponent);
            this.#modalComponent = undefined;
        }
    }
}
