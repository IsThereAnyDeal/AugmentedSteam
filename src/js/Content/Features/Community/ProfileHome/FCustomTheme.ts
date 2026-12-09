import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";
import {mount, unmount} from "svelte";
import ThemeEditor from "@Content/Features/Community/ProfileHome/Components/ThemeEditor.svelte";

export default class FCustomTheme extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.show_custom_themes;
    }

    override async apply(): Promise<void> {
        if (this.context.isPrivateProfile) {
            this.message("Private profile");
            return;
        }
        if (!this.context.isOwnProfile) {
            this.message("Only works on your own profile");
            return;
        }

        if (window.location.hash.startsWith("#theme-editor")) {
            const editor = mount(ThemeEditor, {
                target: document.body,
                props: {
                    onsaved: () => {
                        window.location.hash = "";
                        window.location.reload();
                    },
                    onclose: () => {
                        unmount(editor);
                        this.#applySettingsTheme();
                    }
                }
            });
            return;
        }

        this.#applySettingsTheme();
    }

    #applySettingsTheme(): void {
        const theme = Settings.profile_theme;
        if (theme) {
            document.body.style.setProperty("--gradient-right", theme.gradRight ?? null);
            document.body.style.setProperty("--gradient-left", theme.gradLeft ?? null);
            document.body.style.setProperty("--gradient-background", theme.gradBg ?? null);
            document.body.style.setProperty("--gradient-background-right", theme.gradBgRight ?? null);
            document.body.style.setProperty("--gradient-background-left", theme.gradBgLeft ?? null);
            document.body.style.setProperty("--color-showcase-header", theme.colorShowcase ?? null);
            document.body.style.setProperty("--gradient-showcase-header-left", theme.gradShowcaseLeft ?? null);
            document.body.style.setProperty("--btn-background", theme.btnBg ?? null);
            document.body.style.setProperty("--btn-background-hover", theme.btnBgHover ?? null);
            document.body.style.setProperty("--btn-outline", theme.btnOutline ?? null);
        }
    }
}
