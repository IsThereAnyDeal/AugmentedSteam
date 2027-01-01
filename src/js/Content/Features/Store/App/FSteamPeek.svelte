<script lang="ts">
    import AugmentedSteamApiFacade from "@Content/Facades/AugmentedSteamApiFacade";
    import {onMount} from "svelte";
    import ServiceFactory from "@Protobufs/ServiceFactory";
    import type UserInterface from "@Content/Modules/User/UserInterface";
    import {__moreOnSteampeek} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import SessionCacheApiFacade from "@Content/Facades/SessionCacheApiFacade";
    import type {TSimilarResponse} from "@Background/Modules/AugmentedSteam/_types";
    import ViewOnButton from "@Content/Steam/ViewOnButton.svelte";

    const MaxGames = 8;

    type TSimilarGames = Array<{
        appid: number,
        title: string,
        asset: string|null,
        purchase: string|null
    }>;

    interface Props {
        user: UserInterface;
        language: string;
        appid: number;
        releasedOnly: boolean;
    }

    let { user, language, appid, releasedOnly }: Props = $props();

    let promise: Promise<TSimilarGames> = $state(new Promise(() => {}));

    onMount(() => {
        promise = (async () => {
            let steampeek: TSimilarResponse|null = await SessionCacheApiFacade.get<TSimilarResponse>("steampeek", String(appid));
            if (!steampeek) {
                steampeek = await AugmentedSteamApiFacade.fetchSteamPeek(appid);
                SessionCacheApiFacade.set("steampeek", String(appid), steampeek);
            }

            if (steampeek.length === 0) {
                return [];
            }

            // Release status is only known after querying Steam, so when filtering we have to query all candidates
            const candidates = releasedOnly ? steampeek : steampeek.slice(0, MaxGames);

            const steamResponse = await ServiceFactory.StoreBrowseService(user).getItems({
                context: {
                    language,
                    countryCode: user.storeCountry
                },
                dataRequest: {
                    includeBasicInfo: false,
                    includeAssets: true,
                    includeRelease: releasedOnly,
                },
                ids: candidates.map(item => { return {
                    appid: item.appid
                }})
            });

            const steamMap = new Map(
                steamResponse.storeItems.map(item => {
                    return [item.appid, {
                        asset: item.assets?.header ?? null,
                        purchase: item.bestPurchaseOption?.formattedFinalPrice ?? null,
                        isReleased: item.release ? !item.release.isComingSoon : false
                    }]
                })
            );

            const games = releasedOnly
                ? candidates.filter(item => steamMap.get(item.appid)?.isReleased).slice(0, MaxGames)
                : candidates;

            return games.map(item => {
                const steam = steamMap.get(item.appid);
                return {
                    appid: item.appid,
                    title: item.title,
                    asset: steam?.asset ?? null,
                    purchase: steam?.purchase ?? null,
                }
            });
        })();
    });
</script>


{#await promise then data}
    {#if data.length > 0}
        <section id="steampeek">
            <header>
                <div>SteamPeek</div>
                <ViewOnButton href="https://steampeek.hu/?appid={appid}{releasedOnly ? '&unreleased=false' : ''}">{L(__moreOnSteampeek)}</ViewOnButton>
            </header>

            <ul>
                {#each data as item (item.appid)}
                    <li>
                        <a href="/app/{item.appid}/" data-ds-appid={appid}>
                            <img src="https://shared.fastly.steamstatic.com//store_item_assets/steam/apps/{item.appid}/{item.asset}" alt="{item.title} banner" />
                            <div class="buy">{item.purchase ?? "--"}</div>
                        </a>
                    </li>
                {/each}
            </ul>
        </section>
    {/if}
{/await}


<style>
    section {
        background: radial-gradient(62.67% 62.67% at 62.67% 100%, rgba(255, 255, 255, 0.15) 0%, rgba(116, 133, 140, 0.15) 100%);
        box-shadow: 0 0 12px 0 rgba(0,0,0,.25);
        padding: 16px;
        border-radius: 5px;
        margin-bottom: 20px;
    }

    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;

        & div {
            font-size: 16px;
            text-transform: uppercase;
            font-family: "Motiva Sans",Arial,Helvetica,sans-serif;
            letter-spacing: 1px;
        }
    }


    ul {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
    }
    li {
        list-style-type: none;
        border-radius: 3px;
        overflow: hidden;
    }

    li a {
        display: block;
    }

    img {
        display: block;
        width: 100%;

        &::before {
            display: none;
        }
    }

    .buy {
        background-color: #000;
        font-family: "Motiva Sans",Arial,Helvetica,sans-serif;
        color: #fff;
        height: 38px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        white-space: nowrap;
        padding: 5px 8px;
    }
</style>