<script lang="ts" module>
    import "@melloware/coloris/dist/coloris.css";
    import Coloris from "@melloware/coloris";

    let counter: number = 0;

    Coloris.init();
</script>

<script lang="ts">
    import {onMount, type Snippet, tick} from "svelte";
    import {__close, __theworddefault} from "@Strings/_strings";
    import {L} from "@Core/Localization/Localization";

    const id = "coloris-"+(counter++);

    interface Props {
        value: string,
        defaultColor: string,
        alpha?: boolean,
        onchange?: (color: string) => void,
        children?: Snippet<[void]>
    }

    let {
        value = $bindable(),
        defaultColor,
        alpha = false,
        onchange,
        children
    }: Props = $props();

    let node = $state() as HTMLInputElement;

    onMount(() => {
        Coloris.coloris({
            el: node
        });

        Coloris.setInstance(`#${id}`, {
            theme: "large",
            themeMode: "dark",
            alpha,
            closeButton: true,
            closeLabel: L(__close),
            clearButton: true,
            clearLabel: L(__theworddefault),
            swatches: [
                "#00ce67",
                "#0491bf",
                "#a26426",
                "#800040",
                "#513c73",
                "#4f4f4f",
                "#856d0e",
                "#4c7521"
            ],
            onChange: async (color: string) => {
                if (color === "") {
                    console.log("on change");
                    value = defaultColor;

                    await tick();
                    node.dispatchEvent(new Event('input', { bubbles: true }));
                }
            }
        });

        // to properly update preview
        tick().then(() => {
            node.dispatchEvent(new Event('input', { bubbles: true }));
        });

        function onchangeHandler() {
            onchange?.(value);
        }

        node.addEventListener("change", onchangeHandler);

        return () => {
            node.removeEventListener("change", onchangeHandler);
        };
    });
</script>


<div>
    <label>
        <input type="text" {id} bind:this={node} bind:value>
        {@render children?.()}
    </label>
</div>


<style>
    div {
        display: inline-flex;
    }

    label {
        display: flex;
        align-items: center;
        gap: 5px;
        cursor: pointer;

        &:hover {
            color: var(--color-picket-text-hover, white);
        }
    }

    input {
        width: var(--color-picker-size, 30px);
        height: var(--color-picker-size, 30px);
        padding: 0;
        border: 0;
        cursor: pointer;
    }

    div :global(button) {
        width: 100%;
    }

    div :global(.clr-field) {
        border-radius: 15px;
        overflow: hidden;
        border: 1px solid transparent;
    }
    div :global(.clr-field:hover) {
        border-color: white;
    }
</style>
