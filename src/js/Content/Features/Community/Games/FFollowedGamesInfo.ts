import self_ from "./FFollowedGamesInfo.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CGames from "@Content/Features/Community/Games/CGames";
import Settings from "@Core/Storage/Settings.svelte";
import ServiceFactory, {EOrigin} from "@Protobufs/ServiceFactory";
import {mount} from "svelte";
import {
    CStoreBrowse_GetItems_Request,
    type IStoreItem,
    StoreBrowseContext,
    StoreBrowseItemDataRequest,
    StoreItemID
} from "@Protobufs/Compiled/proto.bundle";
import {DateTime} from "luxon";
import {L} from "@Core/Localization/Localization";
import {__coll_comingSoon} from "@Strings/_strings";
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
    releaseText?: string,
    earlyAccess: boolean,
    demoAppid?: number
}

const PageSize = 50;
// On desktop these are <a> elements; the mobile layout renders them as <span href>/<div href> inside a <button>
const AppLinkSelector = '[href*="store.steampowered.com/app/"]';
const MarkerAttr = "data-as-followed-appid";
const CachePrefix = "followed_games_info";

export default class FFollowedGamesInfo extends Feature<CGames> {

    // In-flight lookups for this page; avoids duplicate requests while React re-renders rows.
    // Results are persisted across page loads in the background session cache.
    private readonly pending: Map<number, Promise<TFollowedGameInfo|null>> = new Map();
    private scheduled: boolean = false;

    override async isEnabled(): Promise<boolean> {
        return Settings.followed_games_info;
    }

    override async apply(): Promise<void> {
        // Steam switches games-page tabs client-side, so keep observing and only act on the Followed tab
        const observer = new MutationObserver(() => this.scheduleScan());
        observer.observe(document.body, {childList: true, subtree: true});
        this.scan();
        this.message("Observing");
    }

    private isFollowedTab(): boolean {
        return new URLSearchParams(window.location.search).get("tab") === "followed"
            || /\/followedgames\/?$/.test(window.location.pathname);
    }

    private scheduleScan(): void {
        if (this.scheduled) { return; }
        this.scheduled = true;
        requestAnimationFrame(() => {
            this.scheduled = false;
            this.scan();
        });
    }

    private scan(): void {
        if (!this.isFollowedTab()) { return; }

        const rows: Array<{appid: number, anchor: HTMLElement}> = [];

        // Each row has two links to the store page (image and title); use the title link as the anchor
        for (const link of document.querySelectorAll<HTMLElement>(`span > ${AppLinkSelector}`)) {
            const appid = Number(link.getAttribute("href")?.match(/\/app\/(\d+)/)?.[1]);
            if (!appid) { continue; }

            const anchor = link.parentElement!;
            const existing = anchor.nextElementSibling;
            if (existing instanceof HTMLElement && existing.hasAttribute(MarkerAttr)) {
                if (existing.getAttribute(MarkerAttr) === String(appid)) {
                    continue;
                }
                // Row was recycled by React for another game
                existing.remove();
            }

            rows.push({appid, anchor});
        }

        if (rows.length === 0) { return; }

        this.load(rows.map(p => p.appid));

        for (const {appid, anchor} of rows) {
            const container = document.createElement("div");
            container.setAttribute(MarkerAttr, String(appid));
            // The row is a CSS grid; the "playtime" area (right under the title) is empty for followed games
            container.style.gridArea = "playtime";
            container.style.alignSelf = "start";
            // Steam's (empty) playtime element shares the cell and comes later in the DOM; stay above it so links are clickable
            container.style.position = "relative";
            container.style.zIndex = "1";
            anchor.after(container);

            this.pending.get(appid)!.then(info => {
                if (!info || !container.isConnected || container.getAttribute(MarkerAttr) !== String(appid)) {
                    return;
                }
                mount(self_, {target: container, props: {info}});
            });
        }
    }

    private cacheKey(appid: number): string {
        // Prices, review labels and release text depend on store country and language
        return `${appid}/${this.context.user.storeCountry}/${this.context.language?.name ?? ""}`;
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

            for (let offset = 0; offset < toFetch.length; offset += PageSize) {
                const chunk = toFetch.slice(offset, offset + PageSize);
                this.fetchChunk(chunk).then(map => {
                    for (const appid of chunk) {
                        const info = map.get(appid) ?? null;
                        // Failures aren't cached, so the next visit retries them
                        if (info) {
                            SessionCacheApiFacade.set(CachePrefix, this.cacheKey(appid), info);
                        }
                        resolvers.get(appid)!(info);
                    }
                });
            }
        })();
    }

    private async fetchChunk(appids: number[]): Promise<Map<number, TFollowedGameInfo>> {
        const result = new Map<number, TFollowedGameInfo>();

        try {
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

            for (const item of response.storeItems) {
                if (item.appid && item.success === 1) {
                    result.set(item.appid, this.toInfo(item));
                }
            }
        } catch (e) {
            this.logError(e, "Failed to load followed games info");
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
            info.releaseText = this.releaseText(release);
        }

        return info;
    }

    private releaseText(release: IStoreItem["release"]): string {
        const fallback = release?.customReleaseDateMessage || L(__coll_comingSoon);
        const timestamp = Number(release?.steamReleaseDate ?? 0);
        if (!timestamp) {
            return fallback;
        }

        const date = DateTime.fromSeconds(timestamp).setLocale(this.context.language?.code ?? "en");
        switch (release?.comingSoonDisplay) {
            case "date_full":
                return date.toLocaleString(DateTime.DATE_MED);
            case "date_month":
                return date.toLocaleString({month: "long", year: "numeric"});
            case "date_quarter":
                return `Q${date.quarter} ${date.year}`;
            case "date_year":
                return String(date.year);
            default:
                return fallback;
        }
    }
}
