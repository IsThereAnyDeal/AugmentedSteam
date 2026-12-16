
export default class UrlUtils {

    static escapeUserUrl(url: string, data: Record<string, string>): string|null {
        if (!data.appName && /\[(NAME|SLUG-|SLUG_)]/g.test(url)) {
            return null;
        }

        if (!/^[^/]+\/\//.test(url)) {
            url = `https://${url}`;
        }

        for (const [pattern, replacement] of Object.entries(data)) {
            url = url.replace(`[${pattern}]`, encodeURIComponent(replacement));
        }

        return URL.parse(url)?.toString() ?? null;
    }
}
