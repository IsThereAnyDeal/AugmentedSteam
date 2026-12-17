import Localization from "@Core/Localization/Localization";
import Settings, {SettingsStore} from "@Core/Storage/Settings.svelte";
import browser, {type Menus} from "webextension-polyfill";
import type {TContextMenuItem} from "@Core/ContextMenuPresets";

export default class ContextMenu {

    static register(): void {
        browser.runtime.onStartup.addListener(ContextMenu.build);
        browser.runtime.onInstalled.addListener(ContextMenu.build);

        if (!browser.contextMenus.onClicked.hasListener(ContextMenu.onClick)) {
            browser.contextMenus.onClicked.addListener(ContextMenu.onClick);
        }
    }

    private static async onClick(info: Menus.OnClickData): Promise<void> {
        await SettingsStore.init();

        let url: string|null = null;
        for (const item of Settings.context_menu) {
            if (item.id === info.menuItemId) {
                url = item.url;
                break;
            }
        }
        if (!url) {
            return;
        }

        let query = info.selectionText!.trim();

        if (url.includes("%keys")) {
            const steamKeys = query.match(/[A-Z0-9]{5}(-[A-Z0-9]{5}){2}/g);

            // Set the query to matched keys if any, otherwise display the selected text anyway
            if (Array.isArray(steamKeys)) {
                query = steamKeys.join(",");
            }

            url = url.replaceAll("%keys", encodeURIComponent(query))
        } else {
            url = url.replaceAll("%s", encodeURIComponent(query))
        }

        browser.tabs.create({ url });
    }

    static async build(): Promise<void> {
        await SettingsStore.init();
        await Localization.init(null);

        await browser.contextMenus.removeAll();

        const items: TContextMenuItem[] = Settings.context_menu;
        for (const item of items) {
            ContextMenu.add(item);
        }
    }

    static add(item: TContextMenuItem): void {
        browser.contextMenus.create({
            id: item.id,
            title: item.name,
            contexts: ["selection"]
        }, () => {
            if (browser.runtime.lastError) {
                console.error("Failed to create context menu item", item, browser.runtime.lastError);
            }
        });
    }
    static async update(item: TContextMenuItem): Promise<void> {
        return browser.contextMenus.update(item.id, {
            title: item.name,
            contexts: ["selection"]
        });
    }

    static async delete(item: TContextMenuItem): Promise<void> {
        return browser.contextMenus.remove(item.id);
    }
}
