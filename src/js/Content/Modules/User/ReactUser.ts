import type UserInterface from "@Content/Modules/User/UserInterface";
import Long from "long";

export default class ReactUser implements UserInterface {

    #steamId: string|undefined;
    #storeCountry: string|undefined;

    get isSignedIn(): boolean {
        return !!this.#steamId;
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
        return this.#storeCountry!;
    }

    get profileUrl(): string {
        return `https://steamcommunity.com${this.profilePath}`
    }

    get profilePath(): string {
        return `/profiles/${this.steamId}/`
    }

    get sessionId(): string|null {
        throw new Error("Not supported");
    }
}

