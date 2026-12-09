import self_ from "./FPlayers.svelte";
import Settings from "@Core/Storage/Settings.svelte";
import Feature from "@Content/Modules/Context/Feature";
import type CApp from "@Content/Features/Store/App/CApp";
import { mount } from "svelte";
import {MountTargetError} from "@Core/Errors/Errors";

export default class FPlayers extends Feature<CApp> {

    override async isEnabled(): Promise<boolean> {
        return Settings.show_players_info
            && !this.context.isDlcLike
            && !this.context.isVideoOrHardware;
    }

    override async apply(): Promise<void> {
        const players = (await this.context.data)?.players;
        if (!players) {
            this.message("No players data");
            return;
        }

        const target = document.querySelector(".rightcol.game_meta_data");
        if (!target) {
            throw new MountTargetError();
        }

        mount(self_, {
            target,
            anchor: target.firstElementChild ?? undefined,
            props: {
                recent: players.recent,
                peakToday: players.peak_today,
                peakAll: players.peak_all
            }
        });
    }
}
