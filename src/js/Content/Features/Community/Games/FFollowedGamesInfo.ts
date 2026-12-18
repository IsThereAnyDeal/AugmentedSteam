import self_ from "./FFollowedGamesInfo.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CGames from "@Content/Features/Community/Games/CGames";
import Settings from "@Core/Storage/Settings.svelte";
import ServiceFactory, {EOrigin} from "@Protobufs/ServiceFactory";
import {mount, unmount} from "svelte";
import {
    CStoreBrowse_GetItems_Request,
    type IStoreItem,
    StoreBrowseContext,
    StoreBrowseItemDataRequest,
    StoreItemID
} from "@Protobufs/Compiled/proto.bundle";
import SessionCacheApiFacade from "@Content/Facades/SessionCacheApiFacade";

export interface TFollowedGameInfo {
    released: boolean,
    free: boolean,
    price?: string,
    originalPrice?: string,
    discount?: number,
    reviews?: {
        label: string,
        score: number,
        percent: number,
        count: number
    },
    // Raw data for unreleased games; the component formats it for display
    release?: {
        date: number,
        display: string,
        message: string
    },
    earlyAccess: boolean,
    demoAppid?: number
}

const PageSize = 50;
// On desktop these are <a> elements; the mobile layout renders them as <span href>/<div href> inside a <button>
const AppLinkSelector = '[href*="store.steampowered.com/app/"]';
const MarkerAttr = "data-as-followed-appid";
const CachePrefix = "followed_games_info";
const PlayedAttr = "data-as-played";

/*
 * Rows are CSS grids: "image title title" / "image playtime playtime" / "image links download".
 * The playtime area (right under the title) is empty for unplayed games, so the info goes there; it sits above
 * Steam's (empty) playtime element, which shares the cell and comes later in the DOM, so links stay clickable.
 * Played games fill that area with stats, so the info moves to the empty bottom-right "download" cell instead.
 * The narrow layout (Steam's 51rem breakpoint) has no bottom row, so it's hidden there for played games.
 */
const Styles = `
[${MarkerAttr}] { grid-area: playtime; align-self: start; position: relative; z-index: 1; }
[${MarkerAttr}][${PlayedAttr}] { grid-area: download; align-self: end; justify-self: end; }
@media (max-width: 51rem) { [${MarkerAttr}][${PlayedAttr}] { display: none; } }
`;

export default class FFollowedGamesInfo extends Feature<CGames> {

    // In-flight lookups for this page; avoids duplicate requests while React re-renders rows.
    // Results are persisted across page loads in the background session cache.
    private readonly pending: Map<number, Promise<TFollowedGameInfo|null>> = new Map();

    // Mounted components, keyed by our row container
    #mounted: Map<HTMLElement, self_> = new Map();

    // Store requests run one at a time across the page, and stop for good after the first failure
    // so we don't make Steam's throttling worse
    #queue: Promise<void> = Promise.resolve();
    #stopped: boolean = false;

    override async isEnabled(): Promise<boolean> {
        return Settings.followed_games_info;
    }

    override async apply(): Promise<void> {
        const style = document.createElement("style");
        style.textContent = Styles;
        document.head.append(style);

        this.context.onPageUpdate.subscribe(() => this.scan(), true);
        this.message("Observing");
    }

    #unmount(container: HTMLElement): void {
        const instance = this.#mounted.get(container);
        if (instance) {
            unmount(instance);
            this.#mounted.delete(container);
        }
        container.remove();
    }

    #unmountAll(): void {
        const containers = document.querySelectorAll<HTMLElement>(`[${MarkerAttr}]`);
        if (this.#mounted.size === 0 && containers.length === 0) {
            return;
        }

        for (const container of this.#mounted.keys()) {
            this.#unmount(container);
        }
        // Containers still waiting for data aren't in #mounted yet
        for (const container of containers) {
            container.remove();
        }
        this.message("Unmounted");
    }

    private scan(): void {
        if (!this.context.isFollowedTab) {
            this.#unmountAll();
            return;
        }

        // Drop components whose rows React has removed
        for (const [container, instance] of this.#mounted) {
            if (!instance.isConnected()) {
                this.#unmount(container);
            }
        }

        const rows: Array<{appid: number, anchor: HTMLElement}> = [];

        // Each row has two links to the store page (image and title); use the title link as the anchor
        for (const link of document.querySelectorAll<HTMLElement>(`span > ${AppLinkSelector}`)) {
            const appid = Number(link.getAttribute("href")?.match(/\/app\/(\d+)/)?.[1]);
            if (!appid) { continue; }

            const anchor = link.parentElement!;
            const existing = anchor.nextElementSibling;
            if (existing instanceof HTMLElement && existing.hasAttribute(MarkerAttr)) {
                if (existing.getAttribute(MarkerAttr) === String(appid)) {
                    // Steam may fill in playtime stats after first rendering the row
                    existing.toggleAttribute(PlayedAttr, this.isPlayed(anchor));
                    continue;
                }
                // Row was recycled by React for another game
                this.#unmount(existing);
            }

            rows.push({appid, anchor});
        }

        if (rows.length === 0) { return; }

        this.load(rows.map(p => p.appid));

        for (const {appid, anchor} of rows) {
            const container = document.createElement("div");
            container.setAttribute(MarkerAttr, String(appid));
            container.toggleAttribute(PlayedAttr, this.isPlayed(anchor));
            anchor.after(container);

            this.pending.get(appid)!.then(info => {
                if (!info || !container.isConnected || container.getAttribute(MarkerAttr) !== String(appid)) {
                    return;
                }
                this.#mounted.set(container, mount(self_, {
                    target: container,
                    props: {info, locale: this.context.language?.code ?? "en"}
                }) as self_);
                this.message(`Mounted ${this.#mounted.size}`);
            });
        }
    }

    private cacheKey(appid: number): string {
        // Prices, review labels and release text depend on store country and language
        return `${appid}/${this.context.user.storeCountry}/${this.context.language?.name ?? ""}`;
    }

    /**
     * Steam's playtime element is the first sibling after the title (skipping ours); for unplayed games it only holds
     * an empty achievements element, for played ones it has "Total played", "Last played", achievements...
     */
    private isPlayed(titleSpan: HTMLElement): boolean {
        let playtime = titleSpan.nextElementSibling;
        if (playtime?.hasAttribute(MarkerAttr)) {
            playtime = playtime.nextElementSibling;
        }
        return !!playtime?.textContent?.trim();
    }

    private load(appids: number[]): void {
        const missing = [...new Set(appids)].filter(appid => !this.pending.has(appid));
        if (missing.length === 0) { return; }

        const resolvers = new Map<number, (info: TFollowedGameInfo|null) => void>();
        for (const appid of missing) {
            this.pending.set(appid, new Promise(resolve => resolvers.set(appid, resolve)));
        }

        (async () => {
            const cached = await Promise.all(missing.map(async appid => {
                try {
                    return await SessionCacheApiFacade.get<TFollowedGameInfo>(CachePrefix, this.cacheKey(appid));
                } catch {
                    return null;
                }
            }));

            const toFetch: number[] = [];
            missing.forEach((appid, i) => {
                const info = cached[i];
                if (info) {
                    resolvers.get(appid)!(info);
                } else {
                    toFetch.push(appid);
                }
            });

            if (toFetch.length > 0) {
                this.#queue = this.#queue.then(() => this.#fetchAll(toFetch, resolvers));
            }
        })();
    }

    async #fetchAll(appids: number[], resolvers: Map<number, (info: TFollowedGameInfo|null) => void>): Promise<void> {
        for (let offset = 0; offset < appids.length; offset += PageSize) {
            if (this.#stopped) {
                for (const appid of appids.slice(offset)) {
                    resolvers.get(appid)!(null);
                }
                return;
            }

            const chunk = appids.slice(offset, offset + PageSize);
            let map: Map<number, TFollowedGameInfo>;
            try {
                map = await this.fetchChunk(chunk);
            } catch (e) {
                this.logError(e, "Failed to load followed games info, stopping");
                this.#stopped = true;
                this.message("Stopped loading after a failed request");
                for (const appid of appids.slice(offset)) {
                    resolvers.get(appid)!(null);
                }
                return;
            }

            for (const appid of chunk) {
                const info = map.get(appid) ?? null;
                // Missing games aren't cached, so the next visit retries them
                if (info) {
                    SessionCacheApiFacade.set(CachePrefix, this.cacheKey(appid), info);
                }
                resolvers.get(appid)!(info);
            }
        }
    }

    private async fetchChunk(appids: number[]): Promise<Map<number, TFollowedGameInfo>> {
        const result = new Map<number, TFollowedGameInfo>();

        const service = ServiceFactory.StoreBrowseService(this.context.user, EOrigin.Community);
        const response = await service.getItems(new CStoreBrowse_GetItems_Request({
            ids: appids.map(appid => new StoreItemID({appid})),
            context: new StoreBrowseContext({
                language: this.context.language?.name,
                countryCode: this.context.user.storeCountry,
                steamRealm: 1
            }),
            dataRequest: new StoreBrowseItemDataRequest({
                includeRelease: true,
                includeReviews: true
            })
        }));

        // Error responses (e.g. throttling) don't always throw, but decode to an empty list;
        // unavailable games still come back, just with success !== 1
        if (response.storeItems.length === 0) {
            throw new Error("Empty GetItems response");
        }

        for (const item of response.storeItems) {
            if (item.appid && item.success === 1) {
                result.set(item.appid, this.toInfo(item));
            }
        }

        return result;
    }

    private toInfo(item: IStoreItem): TFollowedGameInfo {
        const release = item.release;
        const released = !(release?.isComingSoon ?? item.isComingSoon ?? false);
        const purchase = item.bestPurchaseOption;
        const summary = item.reviews?.summaryFiltered;

        const info: TFollowedGameInfo = {
            released,
            free: !!item.isFree,
            earlyAccess: !!(release?.isEarlyAccess ?? item.isEarlyAccess),
            demoAppid: item.relatedItems?.demoAppid?.[0] ?? undefined
        };

        if (purchase?.formattedFinalPrice) {
            info.price = purchase.formattedFinalPrice;
            if (purchase.discountPct && !purchase.hideDiscountPctForCompliance) {
                info.discount = purchase.discountPct;
                info.originalPrice = purchase.formattedOriginalPrice ?? undefined;
            }
        }

        if (summary && summary.reviewCount) {
            info.reviews = {
                label: summary.reviewScoreLabel ?? "",
                score: summary.reviewScore ?? 0,
                percent: summary.percentPositive ?? 0,
                count: summary.reviewCount
            };
        }

        if (!released) {
            info.release = {
                date: Number(release?.steamReleaseDate ?? 0),
                display: release?.comingSoonDisplay ?? "",
                message: release?.customReleaseDateMessage ?? ""
            };
        }

        return info;
    }
}
