/**
 * @contentScript
 * @match *://steamcommunity.com/market/search[/*]
 */

import ReactPage from "@Content/Features/ReactPage";
import CMarketSearch from "./CMarketSearch";

(new ReactPage(CMarketSearch))
    .hydration()
    .then(page => page.run());
