import fs from "node:fs/promises";


function expandPath(path) {

    // match (..)
    let m = path.match(/\((.+?)\)/)
    if (m) {
        let options = m[1].split("|");
        return options
            .map(o => path.replace(m[0], o))
            .map(expandPath)
            .flat();
    }

    // match [..]
    m = path.match(/\[(.+?)\]/);
    if (m) {
        return [
            path.replace(m[0], ""),
            path.replace(m[0], m[1])
        ].map(expandPath)
         .flat();
    }

    return [path];
}

function processPath(path) {
    path = path.replaceAll("\\/", "/");

    const result = new Set();
    for (const parsed of expandPath(path)) {

        if (parsed.endsWith("$")) { // match exact URL, do not expand
            result.add(parsed.replace(/\$$/, ""));
        } else {
            result.add(parsed);

            if (parsed.includes("?")) {
                // we're matching query string in the URL, don't expand further
                continue;
            }
            if (parsed.endsWith("/*")) {
                // no other expansion
                continue;
            }

            if (parsed.endsWith("/")) {
                // if the pattern ends with slash, just add * which will also cover query params
                result.add(`${parsed}*`);
            } else if (!/[*\/]$/.test(parsed)) {
                // if the pattern doesn't end with neither * nor /, expand fully to cover all scenarios
                result.add(`${parsed}?*`);
                result.add(`${parsed}/`);
                result.add(`${parsed}/*`);
            }
        }
    }

    return [...result].sort();
}

export async function process(path) {
    const contents = await fs.readFile(path, "utf8")
    const doc = contents.match(/\/\*\*.+?@contentScript.+?\*\//s);

    if (doc && doc[0]) {
        const matches = doc[0].matchAll(/@match\s+(.+)\s*/g);
        const excludes = doc[0].matchAll(/@exclude\s+(.+)\s*/g);

        return {
            matches: [...(new Set([...matches].map(m => processPath(m[1])).flat()))],
            excludes: [...(new Set([...excludes].map(m => processPath(m[1])).flat()))],
            run_at: "document_end"
        };
    }
    return null;
}
