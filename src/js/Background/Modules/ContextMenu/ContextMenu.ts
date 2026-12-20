import Settings, {SettingsStore} from "@Core/Storage/Settings.svelte";
import browser, {type Menus, type Runtime} from "webextension-polyfill";
import type {TContextMenuItem} from "@Core/ContextMenuPresets";

type MessageSender = Runtime.MessageSender;

export default class ContextMenu {

    static register(): void {
        browser.runtime.onStartup.addListener(ContextMenu.build);
        browser.runtime.onInstalled.addListener(ContextMenu.build);

        if (!browser.contextMenus.onClicked.hasListener(ContextMenu.onClick)) {
            browser.contextMenus.onClicked.addListener(ContextMenu.onClick);
        }

        browser.runtime.onMessage.addListener((message: any, sender: MessageSender) => {
            if (!sender || !sender.tab) { // not from a tab, ignore
                return;
            }

            if (message?.asContextMenuBuild) {
                ContextMenu.build();
            } else if (message?.asContextMenuAdd) {
                ContextMenu.add(message?.asContextMenuAdd);
            } else if (message?.asContextMenuUpdate) {
                ContextMenu.update(message?.asContextMenuUpdate);
            } else if (message?.asContextMenuDelete) {
                ContextMenu.delete(message?.asContextMenuDelete);
            }
        });
    }

    private static async onClick(info: Menus.OnClickData): Promise<void> {
        await SettingsStore.init(true);

        const menu: TContextMenuItem[] = Settings.context_menu;
        let url: string|null = null;
        for (const item of menu) {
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
        await SettingsStore.init(true);
        await browser.contextMenus.removeAll();

        for (const item of Settings.context_menu) {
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
