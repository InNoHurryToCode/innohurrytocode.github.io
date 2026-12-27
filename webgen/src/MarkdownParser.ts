import { Marked } from "marked";
import { baseUrl } from "marked-base-url";
import customHeadingId from "marked-custom-heading-id";
import markedFootnote from "marked-footnote";

export class MarkdownParser
{
    _marked: Marked;

    constructor(rootUrl: string)
    {
        this._marked = new Marked();

        /* Enable: relative path url:
         * """
         * [my url](./relative/path)
         * """
         */
        this._marked.use(baseUrl(rootUrl));

        /* Enable: custom heading id:
         * """
         * # heading {#custom-id}
         * """
         */
        this._marked.use(customHeadingId());

        /* Enable: footnotes:
         * """
         * Here is a simple footnote[^1].
         * ---
         * [^1]: This is a footnote content.
         * """
         */
        this._marked.use(markedFootnote());
    };

    parse(markdown: string): string
    {
        const html = this._marked.parse(markdown, { async: false });
        const trimmed = html.trim();
        return trimmed;
    }
}
