import ContextType from "@Content/Modules/Context/ContextType";
import CBase from "@Content/Features/Common/CBase";
import FHighlightMarketItems from "./FHighlightMarketItems";
import type {ContextParams} from "@Content/Modules/Context/Context";

export default class CMarketSearch extends CBase {

    constructor(params: ContextParams) {

        super(params, ContextType.MARKET_SEARCH, [
            FHighlightMarketItems,
        ]);
    }
}
