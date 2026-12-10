<script lang="ts">
    import {L} from "@Core/Localization/Localization";
    import {
        __about,
        __community,
        __news, __options_ai_title,
        __options_apppage,
        __options_general,
        __price,
        __store
    } from "@Strings/_strings";

    const setup: Array<Array<[string, string]>> = [
        [
            ["general", L(__options_general)],
            ["itad", "IsThereAnyDeal"],
            ["store", L(__store)],
            ["app", L(__options_apppage)],
            ["price", L(__price)],
            ["community", L(__community)],
            ["llm", L(__options_ai_title)]
        ],
        [
            ["about", L(__about)],
            ["changelog", L(__news)]
        ]
    ];

    function select(value: string) {
        selected = value;
        window.location.hash = value;
    }

    interface Props {
        selected?: string;
    }

    let { selected = $bindable(setup[0]![0]![0]) }: Props = $props();
</script>

<aside>
    {#each setup as group}
        <menu class="sidebar__group">
            {#each group as [value, locale]}
                <li>
                    <button type="button"
                            class={{selected: selected === value}}
                            onclick={() => select(value)}>{locale}</button>
                </li>
            {/each}
        </menu>
    {/each}
</aside>


<style>
    aside {
        position: sticky;
        top: var(--spacing-5);
        bottom: 30px;
        max-height: 100vh;
        scrollbar-width: thin;
        box-sizing: border-box;
    }

    menu {
        margin: 0;
        background: var(--sidebar-bg-color);
        padding: var(--spacing-3);
        border-radius: var(--r2);

        & + menu {
            margin-top: var(--spacing-4);
        }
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
        border-radius: var(--r1);

        &:hover {
            background: var(--sidebar-bg-hover-color);
            color: white;
        }
        &.selected {
            background: var(--sidebar-bg-hover-color);
            border-right: 4px solid var(--highlight-color);
        }
    }
</style>
