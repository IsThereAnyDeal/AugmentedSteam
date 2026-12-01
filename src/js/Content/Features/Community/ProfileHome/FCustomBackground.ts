import type CProfileHome from "@Content/Features/Community/ProfileHome/CProfileHome";
import Feature from "@Content/Modules/Context/Feature";
import HTML from "@Core/Html/Html";

export default class FCustomBackground extends Feature<CProfileHome> {

    override async isEnabled(): Promise<boolean> {
        // FIXME setting
        return true;
    }

    override async apply(): Promise<string|null> {
        if (this.context.isPrivateProfile) {
            return "Private profile";
        }

        if (window.location.hash.startsWith("#previewBackground")) {
            let hash: RegExpMatchArray|null = window.location.hash.match(/#previewBackground\/(\d+)\/([a-z0-9.]+)/i);
            let preview: string|null = null;
            if (hash) {
                preview = `https://shared.fastly.steamstatic.com/community_assets/images/items/${hash[1]}/${hash[2]}`;
            } else {
                hash = window.location.hash.match(/#previewBackground\/(economy\/image\/.+)/);
                if (hash) {
                    preview = `https://shared.fastly.steamstatic.com/${hash[1]}`;
                }
            }

            if (preview) {
                this.#setProfileBg(preview);
                return null;
            }
        }

        const result = await this.context.data;
        if (result && result.bg && result.bg.img) {
            this.#setProfileBg(`https://steamcommunity.com/economy/image/${result.bg.img}`);
            return "No custom background set";
        }

        return null;
    }

    #setProfileBg(src: string): void {
        const isVideo = /(webm|mp4)$/.test(src);
        const profilePage = document.querySelector<HTMLElement>(".no_header.profile_page");
        const animatedBgContainer = document.querySelector<HTMLElement>(".profile_animated_background");

        if (!profilePage) {
            return;
        }

        if (isVideo) {
            if (animatedBgContainer) {
                animatedBgContainer.querySelector<HTMLVideoElement>("video")!.src = src;
            } else {
                HTML.afterBegin(profilePage,
                    `<div class="profile_animated_background">
                        <video playsinline autoplay muted loop src="${src}"></video>
                    </div>`);

                profilePage.style.backgroundImage = "none";
            }
        } else {
            if (animatedBgContainer) {
                animatedBgContainer.remove(); // Animated BGs will interfere with static BGs
            }

            profilePage.style.backgroundImage = `url(${src})`;
            profilePage.style.backgroundRepeat = "";

            const img = new Image();
            img.onload = function() {
                if (this.width < 1024) {
                    profilePage.style.backgroundRepeat = "repeat";
                }
            }
            img.src = src;
        }

        if (!profilePage.classList.contains("has_profile_background")) {
            for (const node of [document.body, profilePage, profilePage.querySelector<HTMLElement>(".profile_content")]) {
                node?.classList.add("has_profile_background");
            }
        }
    }
}
