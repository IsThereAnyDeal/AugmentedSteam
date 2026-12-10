<script lang="ts">
    import Logo from "@Assets/logo/logo.svg";
    import {L} from "@Core/Localization/Localization";
    import {__about, __news, __thewordoptions} from "@Strings/_strings";

    interface Props {
        selected: string;
    }

    let {
        selected = $bindable()
    }: Props = $props();

    const options = [
        ["options", L(__thewordoptions)],
        ["about", L(__about)],
        ["changelog", L(__news)]
    ]
</script>


<header>
    <div>
        <a href="https://store.steampowered.com/">
            <img src={Logo} alt="Augmented Steam Logo" />
        </a>

        <menu>
            {#each options as [value, label]}
                <li>
                    <button type="button"
                            class={{selected: selected === value}}
                            onclick={() => selected = value!}>{label}</button>
                </li>
            {/each}
        </menu>
    </div>
</header>


<style>
    header {
        background: var(--sidebar-bg-color);
        margin-bottom: var(--spacing-5);

        & div {
            width: var(--page-width);
            box-sizing: border-box;
            padding-right: calc(220px + var(--spacing-4));
            margin: auto;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
        }
    }

    a {
        padding: var(--spacing-4) 0;
    }

    img {
        height: 60px;
    }

    menu {
        display: flex;
        gap: 1px;
        list-style-type: none;
        margin: 0;
    }

    button {
        display: block;
        font-family: "Roboto Condensed", sans-serif;
        font-size: 20px;
        padding: var(--spacing-1) var(--spacing-4);
        border-radius: var(--r1) var(--r1) 0 0;
        border-bottom: 4px solid transparent;
        transition: background 200ms, border 200ms, color 200ms;

        &:hover {
            color: white;

            &:not(.selected) {
                border-color: var(--secondary);
            }
        }
        &.selected {
            border-color: var(--highlight-color);
        }
    }
</style>
