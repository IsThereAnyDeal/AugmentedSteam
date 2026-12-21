
export default class UrlUtils {

    static escapeUserUrl(url: string, data: Record<string, string>): string|null {
        if (!/^[^/]+\/\//.test(url)) {
            url = `https://${url}`;
        }

        let parsed = URL.parse(url);
        if (!parsed) {
            return null;
        }

        for (const [pattern, replacement] of Object.entries(data)) {
            parsed.pathname = parsed.pathname.replace(`[${pattern}]`, replacement);
            parsed.search = parsed.search.replace(`[${pattern}]`, encodeURIComponent(replacement));
            parsed.hash = parsed.hash.replace(`[${pattern}]`, encodeURIComponent(replacement));
        }

        return parsed.toString() ?? null;
    }
}
