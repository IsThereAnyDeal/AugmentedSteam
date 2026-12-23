import Feature from "@Content/Modules/Context/Feature";
import Settings from "@Core/Storage/Settings.svelte";
import type CWishlist from "@Content/Features/Store/Wishlist/CWishlist";
import Price from "@Content/Modules/Currency/Price";
import SelectorMap from "@Content/SelectorMap";
import Language from "@Core/Localization/Language";
import ServiceFactory, {EOrigin} from "@Protobufs/ServiceFactory";
import {
    CStoreBrowse_GetItems_Request,
    StoreBrowseContext,
    StoreBrowseItemDataRequest,
    StoreItemID
} from "@Protobufs/Compiled/proto.bundle";

export default class FWishlistRestorePriceCut extends Feature<CWishlist> {

    readonly #pageSize = 50;

    /** Undefined while the request is running, or if Steam didn't return any price */
    readonly #cuts: Map<number, number|undefined> = new Map();

    override async isEnabled(): Promise<boolean> {
        return Settings.restore_price_cut;
    }

    override async apply(): Promise<void> {
        this.context.dom.onUpdate.subscribe(() => {
            this.#checkPrices();
        }, true);
    }

    #replace(cutIconNode: HTMLElement, cut: number): void {
        cutIconNode.classList.remove(SelectorMap.wishlist.prices.cutIconClass);

        const node = document.createElement("div");
        node.classList.add(SelectorMap.wishlist.prices.cutClass);
        node.innerText = `-${cut}%`;

        cutIconNode.replaceChildren(node);
    }

    async #loadCuts(appids: number[]): Promise<void> {
        for (const appid of appids) {
            this.#cuts.set(appid, undefined);
        }

        const service = ServiceFactory.StoreBrowseService(this.context.user, EOrigin.Store);
        const context = new StoreBrowseContext({
            countryCode: this.context.user.storeCountry,
            language: (this.context.language ?? Language.default).name,
            steamRealm: 1
        });
        const dataRequest = new StoreBrowseItemDataRequest({includeBasicInfo: true});

        for (let offset = 0; offset < appids.length; offset += this.#pageSize) {
            const ids = appids
                .slice(offset, offset + this.#pageSize)
                .map(appid => new StoreItemID({appid}));

            const response = await service.getItems(new CStoreBrowse_GetItems_Request({context, dataRequest, ids}));
            for (const {appid, bestPurchaseOption} of response.storeItems) {
                if (appid && bestPurchaseOption?.discountPct) {
                    this.#cuts.set(appid, bestPurchaseOption.discountPct);
                }
            }
        }

        this.#checkPrices();
    }

    #checkPrices(): void {
        const dom = this.context.dom.dom;
        const missing: Set<number> = new Set();

        for (let game of dom.gameList?.games ?? []) {
            const {normal, current, icon} = this.context.dom.priceNodes(game.node);
            if (!current || !icon) {
                continue;
            }

            if (!normal) {
                // Compact view doesn't show the normal price, so the cut can't be calculated from the page
                const appid = game.appid?.number;
                if (!appid) {
                    continue;
                }

                const cut = this.#cuts.get(appid);
                if (cut) {
                    this.#replace(icon, cut);
                } else if (!this.#cuts.has(appid)) {
                    missing.add(appid);
                }
                continue;
            }

            if (current.classList.contains(".as-restore")) {
                continue
            }
            current.classList.add(".as-restore");

            const normalPrice = Price.parseFromString(normal.innerText);
            const currentPrice = Price.parseFromString(current.innerText);

            if (normalPrice && currentPrice) {
                const cut = 100 - Math.round((currentPrice.value / normalPrice.value)*100);
                this.#replace(icon, cut);
            }
        }

        if (missing.size > 0) {
            this.#loadCuts([...missing]).catch(e => console.error(e));
        }
    }
}
