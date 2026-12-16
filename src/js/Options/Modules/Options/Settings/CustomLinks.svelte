<script lang="ts">
    import {__options_links_add, __remove} from "@Strings/_strings";
    import {mount, unmount} from "svelte";
    import {L} from "@Core/Localization/Localization";
    import {type TCustomLink} from "@Core/Storage/Settings.svelte";
    import DeleteIcon from "../../Icons/DeleteIcon.svelte";
    import AddIcon from "../../Icons/AddIcon.svelte";
    import CustomLinkDialog from "@Options/Modules/Options/Settings/CustomLinkDialog.svelte";
    import MoveHandleIcon from "@Content/Icons/MoveHandleIcon.svelte";
    import ConfirmDialog from "@Core/Modals/ConfirmDialog";
    import {draggableItem, draggableList, dragHandle} from "@Options/Modules/Options/Settings/DraggableList.svelte";
    import SettingsIcon from "@Content/Icons/SettingsIcon.svelte";
    import CustomLinkImg from "@Core/CustomLinkImg.svelte";

    interface Props {
        type: "store"|"community",
        links: TCustomLink[],
        onsave: (links: TCustomLink[]) => void
    }

    let { type, links, onsave }: Props = $props();

    async function ondelete(index: number): Promise<void> {
        if (!await ConfirmDialog({
            title: L(__remove)
        })) {
            return;
        }
        links.splice(index, 1);
        save();
    }

    function onedit(link: TCustomLink): void {
        const modal = mount(CustomLinkDialog, {
            target: document.body,
            props: {
                type,
                link,
                onsave: (name: string, url: string, icon: string) => {
                    link.name = name;
                    link.url = url;
                    link.icon = icon;
                    save();
                    unmount(modal);
                },
                oncancel: () => {
                    unmount(modal);
                }
            }
        });
    }

    function ondragend(result: TCustomLink[]): void {
        links = result;
        save();
    }

    function addLink(): void {
        const modal = mount(CustomLinkDialog, {
            target: document.body,
            props: {
                type,
                link: {
                    name: "",
                    url: "",
                    icon: ""
                },
                onsave: (name: string, url: string, icon: string) => {
                    links.push({ name, url, icon });
                    save();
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
        onsave($state.snapshot(links));
    }
</script>


<div>
    <ul {@attach draggableList}>
        {#each links as link, index (link)}
            <li {@attach draggableItem<TCustomLink>(link)}>
                <div>
                    <button type="button" class="handle" {@attach dragHandle<TCustomLink>({ondragend})}>
                        <MoveHandleIcon />
                    </button>
                </div>

                <div>
                    <button type="button" class="edit" onclick={() => onedit(link)}>
                        <SettingsIcon />
                    </button>
                </div>

                <div class="main">
                    <span class="ico"> <!-- for icon options in community links -->
                        {#if link.icon !== ""}
                            <CustomLinkImg src={link.icon} />
                        {:else}
                            <i></i>
                        {/if}
                    </span>
                    <div>
                        {link.name}
                        <div class="url">{link.url}</div>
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
    {L(__options_links_add)}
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

        & i {
            display: inline-block;
            width: 16px;
            height: 16px;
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
