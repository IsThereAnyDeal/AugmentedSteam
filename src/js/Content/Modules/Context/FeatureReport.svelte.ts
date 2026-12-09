import {FeatureState} from "@Content/Modules/Context/FeatureState.svelte.js";

export default class FeatureReport {
    enabled: number = $state(0);
    loading: number = $state(0);
    loaded: number = $state(0);
    failed: number = $state(0);

    features: FeatureState[] = $state([]);
}
