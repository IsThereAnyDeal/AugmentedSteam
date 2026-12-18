import browser from "webextension-polyfill";
import type {TContextMenuItem} from "@Core/ContextMenuPresets";

export default class ContextMenuFacade {

    static build(): void {
        browser.runtime.sendMessage({asContextMenuBuild: true });
    }

    static add(item: TContextMenuItem): void {
        browser.runtime.sendMessage({asContextMenuAdd: item });
    }
    static async update(item: TContextMenuItem): Promise<void> {
        browser.runtime.sendMessage({asContextMenuUpdate: item });
    }

    static async delete(item: TContextMenuItem): Promise<void> {
        browser.runtime.sendMessage({asContextMenuDelete: item });
    }
}
