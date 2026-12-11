import Version from "@Core/Version";
import Info from "@Core/Info";
import Settings from "@Core/Storage/Settings.svelte";
import Changelog from "@Core/Update/Changelog.svelte";
import { mount, unmount } from "svelte";

export default class ChangelogHandler {

    static async checkVersion(): Promise<void> {
        const lastVersion = Version.fromString(Settings.version);
        const currentVersion = Version.fromString(Info.version);

        if (currentVersion.isAfter(lastVersion) && Settings.version_show) {
            const changelog = mount(Changelog, {
                target: document.body,
                props: {
                    lastVersion,
                    onclose: () => {
                        Settings.version = Info.version;
                        unmount(changelog)
                    }
                }
            });
        } else {
            // overwrite default setting for new installs, or if user has changelogs off
            Settings.version = Info.version;
        }
    }
}
