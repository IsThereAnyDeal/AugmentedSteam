import self_ from "./FUsefulLinks.svelte";
import type CAccount from "./CAccount";
import Feature from "@Content/Modules/Context/Feature";
import {mount} from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";
import Settings from "@Core/Storage/Settings.svelte";

export default class FUsefulLinks extends Feature<CAccount> {

    public override async isEnabled(): Promise<boolean> {
        return Settings.misc_store;
    }

    public override async apply(): Promise<void> {
        const anchor = document.querySelector(".account_setting_block_short");
        if (!anchor) {
            throw new MountTargetError();
        }

        mount(self_, {
            target: anchor.parentElement!,
            anchor
        });
    }
}
