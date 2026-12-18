import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Feature from "@Content/Modules/Context/Feature";
import HTML from "@Core/Html/Html";
import CustomBackground from "@Content/Features/Community/CustomBackground.svelte";
import ApplyPreviewBackground from "@Content/Features/Community/ProfileHome/Components/ApplyPreviewBackground.svelte";
import {mount} from "svelte";
import Settings from "@Core/Storage/Settings.svelte";

export default class FCustomBackground extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        return Settings.misc_community;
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

        const bg = new CustomBackground();
        await bg.tryMigrate(this.context.user.steamId);
        bg.fromSettings();

        if (window.location.hash.startsWith("#previewBackground/")) {
            bg.fromPath(window.location.hash.replace("#previewBackground/", ""));

            if (bg.hasBg) {
                mount(ApplyPreviewBackground, {
                    target: document.body,
                    props: {
                        onsave: () => {
                            bg.save();
                            window.location.hash = "";
                            window.location.reload();
                        }
                    }
                });
            }
        }

        if (bg.hasBg) {
            this.#setProfileBg(bg);
            return;
        }

        this.message("No custom background set");
    }

    async #setProfileBg(bg: CustomBackground): Promise<void> {
        const profilePage = document.querySelector<HTMLElement>(".no_header.profile_page");
        const animatedBgContainer = document.querySelector<HTMLElement>(".profile_animated_background");

        if (!profilePage) {
            return;
        }

        if (bg.isVideo) {
            if (animatedBgContainer) {
                animatedBgContainer.querySelector<HTMLVideoElement>("video")!.src = bg.url;
            } else {
                HTML.afterBegin(profilePage,
                    `<div class="profile_animated_background">
                        <video playsinline autoplay muted loop src="${bg.url}"></video>
                    </div>`);

                profilePage.style.backgroundImage = "none";
            }
        } else {
            if (animatedBgContainer) {
                animatedBgContainer.remove(); // Animated BGs will interfere with static BGs
            }

            profilePage.style.backgroundImage = `url(${bg.url})`;
            profilePage.style.backgroundRepeat = (await bg.isTiled) ? "repeat" : "";
        }

        if (!profilePage.classList.contains("has_profile_background")) {
            for (const node of [document.body, profilePage, profilePage.querySelector<HTMLElement>(".profile_content")]) {
                node?.classList.add("has_profile_background");
            }
        }
    }
}
