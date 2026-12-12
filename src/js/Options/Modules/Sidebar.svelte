<script lang="ts">
    interface Props {
        selected: string
    }

    let { selected }: Props = $props();

    let setup: Array<[string, string]> = $state([])

    export function add(id: string, title: string) {
        setup.push([id, title]);
    }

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
        grid-area: menu;
        margin: 53px 0 0 0;
        position: sticky;
        top: var(--spacing-5);
        max-height: calc(100vh - 200px);
        scrollbar-width: thin;
        box-sizing: border-box;
        padding: var(--spacing-3);
        overflow: auto;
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
