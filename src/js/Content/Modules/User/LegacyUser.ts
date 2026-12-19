import HTMLParser from "@Core/Html/HtmlParser";
import type UserInterface from "@Content/Modules/User/UserInterface";
import Long from "long";

export default class LegacyUser implements UserInterface {

    #signedIn: boolean = false;
    #steamId: string|undefined;
    #storeCountry: string|undefined;
    #profileUrl: string|undefined;
    #profilePath: string|undefined;

    #sessionId: string|null|undefined;

    set isSignedIn(value: boolean) {
        this.#signedIn = value;
    }

    get isSignedIn(): boolean {
        return this.#signedIn;
    }

    set steamId(value: string) {
        this.#steamId = value;
    }

    get steamId(): string {
        return this.#steamId!;
    }

    get steamIdLong(): Long {
        return Long.fromString(this.#steamId!);
    }

    set storeCountry(value: string) {
        this.#storeCountry = value;
    }

    get storeCountry(): string {
        let country;

        const params = new URLSearchParams(window.location.search);
        if (params.has("cc")) {
            // Support overrides, though this only works when logged out now
            country = params.get("cc");
        } else {
            country = this.#storeCountry;
        }

        if (!country) {
            console.warn("Failed to detect store country, falling back to US");
            country = "US";
        }

        return country;
    }

    set profileUrl(value: string) {
        this.#profileUrl = value;
    }

    get profileUrl(): string {
        return this.#profileUrl!;
    }

    set profilePath(value: string) {
        this.#profilePath = value;
    }

    get profilePath(): string {
        return this.#profilePath!;
    }

    get sessionId(): string|null {
        if (!this.#sessionId) {
            this.#sessionId = HTMLParser.getStringVariable("g_sessionID");
        }
        return this.#sessionId;
    }
}

