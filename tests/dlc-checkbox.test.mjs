import assert from "node:assert/strict";
import test from "node:test";
import {build} from "esbuild";
import svelte from "esbuild-svelte";
import {JSDOM} from "jsdom";

test("DLC checkbox clicks toggle once without activating the row link", async () => {
    const {outputFiles} = await build({
        stdin: {
            contents: `
                import {mount, flushSync} from "svelte";
                import DLCCheckbox from "@Content/Features/Store/App/Components/DLCCheckboxes/DLCCheckbox.svelte";
                import {selectedDlcs} from "@Content/Features/Store/App/Components/DLCCheckboxes/DLCStores.svelte";
                mount(DLCCheckbox, {target: document.querySelector("a"), props: {subid: {number: 42}}});
                flushSync();
                window.isSelected = () => { flushSync(); return selectedDlcs.has(42); };
            `,
            resolveDir: process.cwd(),
        },
        bundle: true,
        outfile: "checkbox.js",
        write: false,
        conditions: ["svelte", "browser"],
        plugins: [svelte({compilerOptions: {css: "external"}})],
    });

    const {window} = new JSDOM('<a href="#details">DLC</a>', {
        url: "https://example.com/",
        runScripts: "outside-only",
    });
    const row = window.document.querySelector("a");
    let rowClicks = 0;
    row.addEventListener("click", () => rowClicks++);
    window.eval(outputFiles[0].text);
    const label = window.document.querySelector("label");
    const input = label.querySelector("input");
    label.click();
    assert.equal(rowClicks, 0);
    assert.equal(window.isSelected(), true);
    assert.equal(input.checked, true);
    input.click();
    assert.equal(window.isSelected(), false);
    assert.equal(input.checked, false);
    await new Promise(resolve => window.setTimeout(resolve, 0));
    assert.equal(window.location.hash, "");
    assert.equal(rowClicks, 0);
    row.click();
    assert.equal(rowClicks, 1);
    window.close();
});
