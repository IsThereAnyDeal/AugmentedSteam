<script lang="ts">
    import {__options_context_add, __remove} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";
    import Settings from "@Core/Storage/Settings.svelte";
    import ConfirmDialog from "@Core/Modals/ConfirmDialog";
    import type {TContextMenuItem} from "@Core/ContextMenuPresets";
    import {mount, unmount} from "svelte";
    import ContextMenuDialog from "@Options/Modules/Options/Settings/ContextMenuDialog.svelte";
    import AddIcon from "@Options/Modules/Icons/AddIcon.svelte";
    import DeleteIcon from "@Options/Modules/Icons/DeleteIcon.svelte";
    import SettingsIcon from "@Content/Icons/SettingsIcon.svelte";
    import MoveHandleIcon from "@Content/Icons/MoveHandleIcon.svelte";
    import {draggableItem, draggableList, dragHandle} from "@Options/Modules/Options/Settings/DraggableList.svelte";
    import ContextMenuFacade from "@Core/ContextMenuFacade";

    let menu: TContextMenuItem[] = $derived(Settings.context_menu);

    async function ondelete(index: number): Promise<void> {
        if (!await ConfirmDialog({
            title: L(__remove)
        })) {
            return;
        }

        await ContextMenuFacade.delete(menu[index]!);
        menu.splice(index, 1);
        save();
    }

    function onedit(item: TContextMenuItem): void {
        const modal = mount(ContextMenuDialog, {
            target: document.body,
            props: {
                item,
                onsave: (name: string, url: string) => {
                    item.name = name;
                    item.url = url;
                    save();
                    ContextMenuFacade.update(item);
                    unmount(modal);
                },
                oncancel: () => {
                    unmount(modal);
                }
            }
        });
    }

    function ondragend(result: TContextMenuItem[]): void {
        menu = result;
        save();
        ContextMenuFacade.build();
    }

    function addLink(): void {
        const modal = mount(ContextMenuDialog, {
            target: document.body,
            props: {
                item: {
                    name: "",
                    url: ""
                },
                onsave: (name: string, url: string) => {
                    const item = {
                        id: `menu-${Date.now()}`,
                        name,
                        url
                    };
                    menu.push(item);
                    save();
                    ContextMenuFacade.add(item);
                    unmount(modal);
                },
                oncancel: () => {
                    unmount(modal);
                }
            }
        });
        save();
    }

    function save() {
        Settings.context_menu = $state.snapshot(menu);
    }
</script>

<div>
    <ul {@attach draggableList}>
        {#each menu as item, index (item)}
            <li {@attach draggableItem<TContextMenuItem>(item)}>
                <div>
                    <button type="button" class="handle" {@attach dragHandle<TContextMenuItem>({ondragend})}>
                        <MoveHandleIcon />
                    </button>
                </div>

                <div>
                    <button type="button" class="edit" onclick={() => onedit(item)}>
                        <SettingsIcon />
                    </button>
                </div>

                <div class="main">
                    <div>
                        {item.name}
                        <div class="url">{item.url}</div>
                    </div>
                </div>

                <div>
                    <button type="button" class="delete" onclick={() => ondelete(index)}>
                        <DeleteIcon />
                    </button>
                </div>
            </li>
        {/each}
    </ul>
</div>

<button type="button" class="add" onclick={addLink}>
    <AddIcon />
    {L(__options_context_add)}
</button>


<style>
    ul, li {
        list-style-type: none;
        margin: 0;
        padding: 0;
    }

    li {
        min-height: 52px;
        box-sizing: border-box;
        border-radius: var(--r2);
        padding: var(--spacing-3);
        display: grid;
        grid-template-columns: auto auto 1fr auto;
        gap: var(--spacing-4);
        align-items: center;
        background: hsla(from var(--secondary) h s l / 0.4);

        &:global(.is-dragged) {
            background: hsla(from var(--accent) h s l / 0.4);
        }

        & + li {
            margin-top: var(--spacing-1);
        }
    }

    .main {
        display: flex;
        align-items: center;
        line-height: var(--text-size);
        gap: var(--spacing-2);
        border-left: 1px solid var(--body-bg-color);
        padding-left: var(--spacing-3);

        & .url {
            color: var(--text-sub);
            font-size: 0.85em;
        }
    }

    .handle:hover :global(i) {
        color: var(--text-bright);
        cursor: move;
    }

    .edit:hover :global(i) {
        color: var(--highlight-color);
    }

    .delete:hover :global(i) {
        color: var(--color-error);
    }

    .add {
        color: var(--text-color);
        margin-top: var(--spacing-3);
        padding: var(--spacing-1) var(--spacing-3);

        &:hover {
            color: var(--text-bright);
        }
    }
</style>
