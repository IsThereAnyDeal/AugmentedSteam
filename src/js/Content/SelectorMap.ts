const map = {
    global: {
        isReact: "#StoreTemplate,#CommunityTemplate",
        header: "#global_header" // legacy
            + ",#StoreTemplate header" // react store
            + ",#CommunityTemplate header" // react community
            + ",header._7urhuKLYiUk-", // workshop
        menuTarget: "header nav + div" // react
            + ",#global_action_menu"   // legacy
    },
    quicksearch: {
        container:
            ".O2jUvAs3OiU- ._6udfJIcyaRc-" // generic store
          + ", .c9zw0GyPYDc-", // wishlist
        title:
            ".-sYwJqKAVvw-" // generic store
          + ", .kNeH7jZB5vg-", // wishlist
        capsuleContainer:
            ".Jhq3hD97Ms8-" // generic store
          + ", .JImNxATJ1xc-" // wishlist
    },
    store: {
        searchbox: "input[name='term']",
        quicksearch: {
            container: ".O2jUvAs3OiU- ._6udfJIcyaRc-",
            title: ".FY3FS-llgYw-",
            capsuleContainer: ".Jhq3hD97Ms8-"
        },
        app: {
            achievementBar: ".uZGVdQKYKa0-",
            highlightSlider: ".PXfzURLcJGs-",
            highlightSliderCurrentNode: ".OX1oObP8BBs-.HxQpo4wzmz8-",
            reviewSummary: ".d57g2l1FXWk-"
        },
        cart: {
            yourShoppingCartBreadcrumb: ".l3tXfL5lEk0-"
        },
        pointsShop: {
            modal: ".FullModalOverlay",
            profileBgImagePreviewVideo:  "._3vVSBTFSZow-.apjs9cYrPQU- source", // first selector filters type, second selects actual preview
            profileBgImagePreviewStatic: "._3vVSBTFSZow-.apjs9cYrPQU- .MUXvc-K-iPA-", // first selector filters type, second selects actual preview
            profileBgActions: ".NC2LiacfVDs-"
        }
    },
    wishlist: {
        quicksearch: {
            container: ".c9zw0GyPYDc-",
            title: ".kNeH7jZB5vg-",
            capsuleContainer: ".JImNxATJ1xc-"
        },
        parent: "section.jGMVnjZbmZM-",
        header: ".KFyvA5BJClc-",
        gameList: ".PLkUpk974nY-.Panel",
        game: ".PE-3oq-yIvg-.Panel",
        titleNode: "a.I8vuMMV-osE-[href*='/app/']",
        categoriesNode: ".lZzQoZsDjew-",
        prices: {
            parent: "._5obTMJByPr0-",
            normal: "._9Rf9BwU0xAQ-, .r4XxdUG9Bg0-",
            current: ".-HQzBzl6lqI-",
            cutIconNode: ".rsMD9WnTopA-.OaA5Hz-VGBw-",
            cutIconClass: "OaA5Hz-VGBw-",
            cutClass: "hPiY1A-1izA-",
        }
    },
    market: {
        listing: {
            sellColumn: ".M-j4g1Xmya4- .ekE5QEU9qis-:last-child",
            addToWatchlistBox: ".KHOD4K-lWWs-.rFurYHdyDxI-"
        },
        search: {
            container: "div._2GVSg8ucdBQ-:has(a.SxMdVrGe9aY-.mMHE23-XFxU-)"
        },
        header: "._6ogph74EeuE-.mMHE23-XFxU-.FNhAUA3fabk-",
        sell: {
            listingTable: ".TTvtyy-O6d4-",
            listingLink: "a.Brqmv0pTeNM-"
        }
    },
    profile: {
        settings: {
            body: ".c43-A-W1A-c-"
        }
    }
}


let override: any = null;
export function overrideSelectorMap(newMap: any): void {
    override = newMap && typeof newMap === "object"
        ? newMap
        : null;
}

const cache = new WeakMap();

function createProxy(target: any, path: PropertyKey[] = []) {
    if (cache.has(target)) {
        return cache.get(target);
    }

    const proxy = new Proxy(target, {
        get(target, prop, receiver) {
            const value = Reflect.get(target, prop, receiver);

            if (typeof value === "object" && value !== null) {
                return createProxy(value, [...path, prop]);
            }

            let current = override;
            for (const p of path) {
                if (!current) {
                    break;
                }
                current = current[p];
            }

            const other = current?.[prop];
            return typeof other === typeof value
                ? other
                : value;
        },
        set() {
            throw new Error("SelectorMap cannot be directly modified");
        },
        deleteProperty() {
            throw new Error("SelectorMap cannot be directly modified");
        }
    });
    cache.set(target, proxy);

    return proxy;
}

const proxyMap = createProxy(map) as unknown as typeof map;

export default proxyMap;
