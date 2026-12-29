import { Marked } from "marked";
import { baseUrl } from "marked-base-url";
import markedAlert from "marked-alert";
import customHeadingId from "marked-custom-heading-id";
import markedFootnote from "marked-footnote";

export class MarkdownParser
{
    _marked: Marked;

    constructor(rootUrl: string)
    {
        this._marked = new Marked();

        /* Enable: GFM alerts
         * """
         * > [!NOTE]
         * > Highlights information that users should take into account, even when skimming.
         *
         * > [!TIP]
         * > Optional information to help a user be more successful.
         *
         * > [!IMPORTANT]
         * > Crucial information necessary for users to succeed.
         *
         * > [!WARNING]
         * > Critical content demanding immediate user attention due to potential risks.
         *
         * > [!CAUTION]
         * > Negative potential consequences of an action.
         * """
         */
        this._marked.use(markedAlert({
            className: "alert",
            variants: [
                {
                    type: "note",
                    icon: ""
                },
                {
                    type: "tip",
                    icon: ""
                },
                {
                    type: "important",
                    icon: ""
                },
                {
                    type: "warning",
                    icon: ""
                },
                {
                    type: "caution",
                    icon: ""
                }
            ]
        }));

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
