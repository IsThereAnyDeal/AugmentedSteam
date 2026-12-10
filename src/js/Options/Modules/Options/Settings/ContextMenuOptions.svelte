<script lang="ts">
    import {
        __options_contextItad,
        __options_contextProtondb,
        __options_contextSteamdb,
        __options_contextSteamdbInstant,
        __options_contextSteamKeys,
        __options_contextSteamLucky,
        __options_contextSteamMarket,
        __options_contextSteamStore
    } from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import Toggle from "../Components/Toggle.svelte";
    import ContextMenu, {type ContextMenuKeys} from "@Background/Modules/ContextMenu/ContextMenu";
    import Settings from "@Core/Storage/Settings.svelte";

    async function onchange(key: ContextMenuKeys, value: boolean): Promise<void> {
        Settings[key] = value;
        ContextMenu.update(key);
    }
</script>

<Toggle value={Settings.context_steam_store} ontoggle={value => onchange("context_steam_store", value)}>
    {L(__options_contextSteamStore, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_steam_lucky}
        ontoggle={value => onchange("context_steam_lucky", value)}>
    {L(__options_contextSteamLucky, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_steam_market}
        ontoggle={value => onchange("context_steam_market", value)}>
    {L(__options_contextSteamMarket, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_itad}
        ontoggle={value => onchange("context_itad", value)}>
    {L(__options_contextItad, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_steamdb}
        ontoggle={value => onchange("context_steamdb", value)}>
    {L(__options_contextSteamdb, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_steamdb_instant}
        ontoggle={value => onchange("context_steamdb_instant", value)}>
    {L(__options_contextSteamdbInstant, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_protondb}
        ontoggle={value => onchange("context_protondb", value)}>
    {L(__options_contextProtondb, {query: "..."})}
</Toggle>

<Toggle value={Settings.context_steam_keys}
        ontoggle={value => onchange("context_steam_keys", value)}>
    {L(__options_contextSteamKeys)}
</Toggle>
