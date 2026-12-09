import type Context from "@Content/Modules/Context/Context";
import Feature from "@Content/Modules/Context/Feature";

export class FeatureState {
    #feature: Feature<Context>

    enabled: boolean = $state(false);
    loading: boolean = $state(false);
    failed: boolean = $state(false);
    log: string[] = $state([]);

    constructor(feature: Feature<Context>) {
        this.#feature = feature;
    }

    get name(): string {
        return this.#feature.name;
    }

    message(message: string): void {
        this.log.push(message);
    }
}