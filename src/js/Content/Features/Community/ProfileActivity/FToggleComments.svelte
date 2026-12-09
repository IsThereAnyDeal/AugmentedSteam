<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {__hideComments, __showComments,} from "@Strings/_strings";
    import Settings from "@Core/Storage/Settings.svelte";
    import {mount, onMount, unmount} from "svelte";
    import HideAnnouncementCommentsModal
        from "@Content/Features/Community/ProfileActivity/ToggleComments/HideAnnouncementCommentsModal.svelte";
    import type ASEventHandler from "@Content/Modules/Events/ASEventHandler";

    interface Props {
        settingsChangeEventHandler: ASEventHandler,
        ontoggle: (show: boolean) => void
    }

    let { settingsChangeEventHandler, ontoggle }: Props = $props();

    let show: boolean = $state(!Settings.hideannouncementcomments);

    async function onclick() {
        if (!Settings.hideannouncementcomments) {
            if (Settings.hideannouncementcomments === null) {
                const modal = mount(HideAnnouncementCommentsModal, {
                    target: document.body,
                    props: {
                        onenable: () => {
                            Settings.hideannouncementcomments = true;
                            settingsChangeEventHandler.dispatch();
                            unmount(modal);
                        },
                        oncancel: () => {
                            Settings.hideannouncementcomments = false;
                            unmount(modal);
                        }
                    }
                });
            }
        }

        show = !show;
        ontoggle(show);
    }

    onMount(() => {
        settingsChangeEventHandler.subscribe(() => {
            if (Settings.hideannouncementcomments) {
                show = false;
                ontoggle(false);
            }
        });
    })
</script>


<button type="button" class="btn_grey_grey btn_small_thin as_comments_toggle" {onclick}>
    <span>
        {L(show ? __hideComments : __showComments)}
    </span>
</button>


<style>
    .as_comments_toggle {
        float: right;
        margin-right: 6px;
    }
</style>