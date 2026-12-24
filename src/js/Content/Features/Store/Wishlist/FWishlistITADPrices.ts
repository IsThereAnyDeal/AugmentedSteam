import type CWishlist from "@Content/Features/Store/Wishlist/CWishlist";
import Feature from "@Content/Modules/Context/Feature";
import Prices from "@Content/Modules/Prices/Prices";
import PriceOverview from "@Content/Modules/Prices/PriceOverview.svelte";
import ServiceFactory from "@Protobufs/ServiceFactory";
import type {StoreItem_PurchaseOption} from "@Protobufs/Compiled/proto.bundle";
import Settings from "@Core/Storage/Settings.svelte";
import type {TPriceOverview} from "@Background/Modules/AugmentedSteam/_types";
import {mount, unmount} from "svelte";

export default class FWishlistITADPrices extends Feature<CWishlist> {

    private loader: Prices|undefined;
    private cached: Map<number, TPriceOverview|null> = new Map();
    private chunks: Array<number[]> = [];
    private promises: Map<number, Promise<void>> = new Map();

    private regionalCache: Map<number, Promise<Map<string, StoreItem_PurchaseOption.$Properties>>> = new Map();

    private currentHoverNode: Element|null = null;
    private currentHoverAppid: number|null = null;
    private currentElement: PriceOverview|null = null;

    override async isEnabled(): Promise<boolean> {
        return Settings.showlowestprice_onwishlist;
    }

    override async apply(): Promise<void> {
        this.loader = new Prices(this.context.user);

        const ChunkSize = 40;
        const appids = this.context.wishlistData.map(({appid})=> appid);
        this.chunks = [];
        for (let i=0; i<appids.length; i += ChunkSize) {
            this.chunks.push(appids.slice(i, i + ChunkSize));
        }

        document.body.addEventListener("mouseover", e => {
            const dom = this.context.dom;
            const node = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");

            if (this.currentHoverNode === node) {
                return;
            }
            this.currentHoverNode = node;

            if (!node) {
                this.currentHoverAppid = null;
                this.detachPrice();
                return;
            }

            const appid = dom.appid(dom.titleNode(node)!)!.number;
            if (appid === this.currentHoverAppid) {
                return;
            }

            this.currentHoverAppid = appid;
            this.attachPrice(node, appid);
        });
    }

    private async attachPrice(node: HTMLElement, appid: number): Promise<void> {
        if (!this.cached.has(appid)) {
            for (let i=0; i<this.chunks.length; i++) {
                const chunk = this.chunks[i]!;
                if (chunk.includes(appid)) {
                    let promise: Promise<void>|undefined = this.promises.get(i);

                    if (!promise) {
                        promise = (async () => {
                            const {prices} = await this.loader!.load({apps: chunk});
                            for (const {id, data} of prices) {
                                this.cached.set(id, data);
                            }
                            for (const appid of chunk) {
                                if (!this.cached.has(appid)) {
                                    this.cached.set(appid, null);
                                }
                            }
                        })();
                        this.promises.set(i, promise);
                    }
                    await promise;
                    break;
                }
            }

            if (appid !== this.currentHoverAppid) {
                return;
            }
        }

        const data = this.cached.get(appid);

        const countries = this.regionalCountries();
        let regional: {user: CWishlist["user"], countries: string[], prices: Map<string, StoreItem_PurchaseOption.$Properties>}|undefined;
        if (data && countries.length > 0) {
            const prices = await this.loadRegional(appid, countries);
            if (appid !== this.currentHoverAppid) {
                return;
            }
            // Local price is required as the comparison base
            if (prices.has(this.context.user.storeCountry.toLowerCase())) {
                regional = {user: this.context.user, countries, prices};
            }
        }

        this.detachPrice();

        if (data && this.currentHoverAppid === appid) {
            // margin of game node
            const margin = window.getComputedStyle(this.context.dom.gameNode(node)).marginBottom;
            this.currentElement = mount(PriceOverview, {
                target: node,
                props: {
                    data,
                    regional,
                    marginTop: `-${margin}`,
                    marginBottom: margin
                }
            }) as PriceOverview;
        }
    }

    private regionalCountries(): string[] {
        if (!Settings.regional_onwishlist || Settings.showregionalprice === "off" || !Settings.regional_countries?.length) {
            return [];
        }
        const countries = [...Settings.regional_countries];
        const local = this.context.user.storeCountry.toLowerCase();
        if (!countries.includes(local)) {
            countries.push(local);
        }
        return countries;
    }

    private loadRegional(appid: number, countries: string[]): Promise<Map<string, StoreItem_PurchaseOption.$Properties>> {
        let promise = this.regionalCache.get(appid);
        if (!promise) {
            promise = (async () => {
                const prices: Map<string, StoreItem_PurchaseOption.$Properties> = new Map();
                await Promise.all(countries.map(async country => {
                    try {
                        const data = await ServiceFactory.StoreBrowseService(this.context.user).getItems({
                            context: {
                                language: this.context.language?.name ?? "english",
                                countryCode: country,
                                steamRealm: 1
                            },
                            dataRequest: {
                                includeAllPurchaseOptions: true
                            },
                            ids: [{appid}]
                        });
                        const item = data.storeItems[0];
                        const option = item?.bestPurchaseOption ?? item?.purchaseOptions?.[0];
                        if (option) {
                            prices.set(country, option);
                        }
                    } catch {
                        // Ignore failed countries, they will be shown as unavailable
                    }
                }));
                return prices;
            })();
            this.regionalCache.set(appid, promise);
        }
        return promise;
    }

    private detachPrice(): void {
        if (this.currentElement) {
            unmount(this.currentElement);
        }
    }
}
