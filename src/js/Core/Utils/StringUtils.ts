
export default class StringUtils {

    static clearSpecialSymbols(str: string): string {
        return str.replace(/[\u00AE\u00A9\u2122]/g, "");
    }
}
