<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __community,
        __options_ai_title,
        __options_apppage,
        __options_general,
        __price,
        __store
    } from "@Strings/_strings";

    const setup: Array<[string, string]> = [
        ["general", L(__options_general)],
        ["store", L(__store)],
        ["app", L(__options_apppage)],
        ["price", L(__price)],
        ["community", L(__community)],
        ["itad", "IsThereAnyDeal"],
        ["llm", L(__options_ai_title)]
    ];


    interface Props {
        selected: string;
    }

    let { selected }: Props = $props();

    function select(value: string) {
        const target = document.getElementById(value);
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }
</script>


<menu>
    {#each setup as [value, locale]}
        <li>
            <button type="button"
                    class={{selected: selected === value}}
                    onclick={() => select(value)}>{locale}</button>
        </li>
    {/each}
</menu>


<style>
    menu {
        margin: 53px 0 0 0;
        position: sticky;
        top: var(--spacing-5);
        bottom: 30px;
        max-height: 100vh;
        scrollbar-width: thin;
        box-sizing: border-box;
        padding: var(--spacing-3);
    }

    li {
        list-style-type: none;
        padding: 0;
        margin: 0;

        & + li {
            margin-top: var(--spacing-1);
        }
    }

    button {
        width: 100%;
        text-align: left;
        display: block;
        font-size: 15px;
        padding: var(--spacing-1) var(--spacing-2);
        color: var(--text-color);

        &:hover {
            color: var(--text-bright);
        }
        &.selected {
            color: var(--highlight-color);
        }
    }
</style>
