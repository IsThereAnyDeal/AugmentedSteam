import Feature from "@Content/Modules/Context/Feature";
import type CApp from "@Content/Features/Store/App/CApp";
import Price from "@Content/Modules/Currency/Price";
import {mount} from "svelte";
import DLCCheckbox from "@Content/Features/Store/App/Components/DLCCheckboxes/DLCCheckbox.svelte";
import SelectOptions from "@Content/Features/Store/App/Components/DLCCheckboxes/SelectOptions.svelte";
import SubId from "@Content/Modules/GameId/SubId";
import {
    allDlcs,
    dlcPriceMap,
    ownedDlcs,
    wishlistedDlcs
} from "@Content/Features/Store/App/Components/DLCCheckboxes/DLCStores.svelte";
import AddToCart from "@Content/Features/Store/App/Components/DLCCheckboxes/AddToCart.svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FDLCCheckboxes extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_store;
    }

    override async apply(): Promise<void> {
        const dlcSection = document.querySelector(".game_area_dlc_section");
        if (!dlcSection) {
            this.message("DLC Section not found");
            return;
        }

        let paidDlcs: number = 0;

        for (const dlcRow of dlcSection.querySelectorAll(".game_area_dlc_row")) {
            const subidNode = dlcRow.querySelector<HTMLInputElement>("input[name^=subid]");
            if (!subidNode) {
                continue;
            }
            paidDlcs++;

            const subid = new SubId(Number(subidNode.value));

            allDlcs.add(subid.number);

            if (dlcRow.classList.contains("ds_wishlist")) {
                wishlistedDlcs.add(subid.number);
            } else if (dlcRow.classList.contains("ds_owned")) {
                ownedDlcs.add(subid.number);
            }

            const priceNode = dlcRow.querySelector(".discount_final_price")
                ?? dlcRow.querySelector(".game_area_dlc_price");

            const price = !priceNode ? null : Price.parseFromString(priceNode.textContent!);
            if (price !== null) {
                dlcPriceMap.set(subid.number, price);
            }

            dlcRow.classList.add("as-dlc-row"); // needed for styling checkboxes

            mount(DLCCheckbox, {
                target: dlcRow,
                props: {
                    subid
                }
            });
        }

        if (paidDlcs > 0) {
            mount(SelectOptions, {
                target: dlcSection,
                anchor: dlcSection.querySelector(".game_area_dlc_list")!
            });

            const dlcForm = dlcSection.querySelector("form")!;
            mount(AddToCart, {
                target: dlcForm,
                anchor: dlcForm.lastElementChild ?? undefined
            });
        }
    }
}
