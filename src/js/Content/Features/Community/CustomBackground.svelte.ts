import Settings from "@Core/Storage/Settings.svelte";
import AugmentedSteamApiFacade from "@Content/Facades/AugmentedSteamApiFacade";


export default class CustomBackground {

    #path: string|null = $state(null);

    /*
     * TODO temporary, migration feature.
     *   Remove in later versions, we will no longer store background on server
     */
    async tryMigrate(steamId: string): Promise<this> {
        if (!Settings.profile_bg_fetched) {
            try {
                const data = await AugmentedSteamApiFacade.getProfileData(steamId);
                if (data.bg.img) {
                    Settings.profile_bg = "/economy/image/" + data.bg.img;
                }
                Settings.profile_bg_fetched = true;
            } catch {
                // do nothing
            }
        }
        return this;
    }

    fromSettings(): this {
        this.#path = Settings.profile_bg === ""
            ? null
            : Settings.profile_bg;
        return this;
    }

    fromPath(path: string): this {
        // TODO validation? validate what?
        this.#path = path;
        return this;
    }

    get hasBg(): boolean {
        return this.#path !== null;
    }

    get url(): string {
        if (this.#path === null) {
            throw new Error("Background path is null");
        }

        return this.#path.startsWith("/economy/image/")
            ?`https://community.akamai.steamstatic.com/${this.#path}`
            : `https://shared.fastly.steamstatic.com/community_assets/images/items/${this.#path}`;
    }

    get isVideo(): boolean {
        return /(webm|mp4)$/.test(this.#path ?? "");
    }

    get isTiled(): Promise<boolean> {
        if (!this.#path) {
            return Promise.resolve(false);
        }

        const url = this.url;
        return new Promise<boolean>(resolve => {
            const img = new Image();
            img.onload = function() {
                // @ts-expect-error
                resolve(this.width < 1024)
            }
            img.src = url;
        });
    }

    save(): void {
        Settings.profile_bg = this.#path ?? "";
    }

    clear(): void {
        Settings.profile_bg = "";
        this.#path = null;
    }
}