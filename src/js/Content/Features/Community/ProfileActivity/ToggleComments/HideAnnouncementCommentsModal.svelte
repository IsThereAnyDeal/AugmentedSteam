<script lang="ts">
    import Modal from "@Core/Modals/Contained/Modal.svelte";
    import {L} from "@Core/Localization/Localization";
    import {
        __featureHint_desc,
        __featureHint_reminder,
        __options_hideannouncementcomments,
        __thewordno, __thewordyes
    } from "@Strings/_strings";

    interface Props {
        onenable: () => void,
        oncancel: () => void
    }

    let { onenable, oncancel }: Props = $props();
</script>


<Modal title="Augmented Steam" buttons={{
    primary: L(__thewordyes),
    cancel: L(__thewordno)
}} onprimary={onenable} {oncancel}>
    {L(__featureHint_desc)}
    <div>{L(__options_hideannouncementcomments)}</div>
    {L(__featureHint_reminder)}
</Modal>


<style>
    div {
        margin: 12px 0;
        color: white;
    }
</style>