
export type ASEvent<T> = {data: T};
export type ASEventListener<T> = (e: ASEvent<T>) => void;

export default class ASEventHandler<T = void> {

    readonly #listeners: ASEventListener<T>[] = [];
    #wasDispatched: boolean = false;
    #data: T|undefined;

    constructor(data: T|undefined=undefined) {
        this.#data = data;
    }

    subscribe(listener: ASEventListener<T>, forceDispatch: boolean=false): void {
        this.#listeners.push(listener);

        if (!this.#wasDispatched || forceDispatch) {
            this.#invoke(listener);
        }
    }

    #invoke(listener: ASEventListener<T>) {
        listener({data: this.#data!});
    }

    dispatch(data: T): void {
        this.#data = data;

        for (let listener of this.#listeners) {
            this.#invoke(listener);
        }

        this.#wasDispatched = true;
    }
}
