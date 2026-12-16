
export default class UrlUtils {

    static slugify(value: string, separator: string): string {
        return value.replaceAll(/\W+/g, separator);
    }

    static escapeUserUrl(url: string, data: {
        storeid: string,
        appid: number,
        communityAppid: number,
        appName?: string
    }): string|null {
        if (!data.appName && /\[(NAME|SLUG-|SLUG_)]/g.test(url)) {
            return null;
        }

        if (!/^[^/]+\/\//.test(url)) {
            url = `https://${url}`;
        }

        for (const [pattern, replacement] of [
            ["ID", data.storeid],
            ["APPID", String(data.appid)],
            ["COMMUNITY-APPID", String(data.communityAppid)],
            ...(data.appName
                ? [
                    ["NAME", data.appName!],
                    ["SLUG-", this.slugify(data.appName!, "-")],
                    ["SLUG_", this.slugify(data.appName!, "_")]
                ]
                : [])
        ] as Array<[string, string]>) {
            url = url.replace(`[${pattern}]`, encodeURIComponent(replacement));
        }

        return URL.parse(url)?.toString() ?? null;
    }
}
