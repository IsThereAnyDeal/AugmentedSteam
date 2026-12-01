<script lang="ts">
    import {__wishlist} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";

    interface Props {
        count: Promise<string|null>
    }

    let { count }: Props = $props();
</script>


<div class="profile_count_link ellipsis">
    <a href="https://store.steampowered.com/wishlist{window.location.pathname}">
        <span class="count_link_label">{L(__wishlist)}</span>&nbsp;
        <span class="profile_count_link_total">
            {#await count then value}
                {#if value !== null}{value}{/if}
            {/await}
        </span>
    </a>
</div>
