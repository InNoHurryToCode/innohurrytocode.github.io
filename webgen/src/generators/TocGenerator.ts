import { Slugger } from "../Slugger.ts";

// ================================================================
// Types
// ================================================================

interface Heading
{
    text: string;
    id: string;
    depth: number;
}

// ================================================================
// TocGenerator
// ================================================================

export class TocGenerator
{
    _slugger: Slugger;

    constructor(slugger: Slugger)
    {
        this._slugger = slugger;
    }

    buildHtml(headings: Heading[]): string
    {
        if (headings.length === 0)
        {
            return "";
        }

        const root = headings[0];

        if (!root)
        {
            return "";
        }

        let html = "";
        let previousDepth = root.depth;

        for (const heading of headings)
        {
            while (previousDepth < heading.depth)
            {
                html += `<ul class="nh-toc-sub">\n`;
                ++previousDepth;
            }

            while (previousDepth > heading.depth)
            {
                html += `</ul>\n`;
                --previousDepth;
            }

            html += `<li><a href="#${heading.id}">${heading.text}</a></li>\n`;
        }

        while (previousDepth > root.depth)
        {
            html += `</ul>\n`;
            --previousDepth;
        }

        return html;
    }

    process(markdown: string): string
    {
        // reset slugger for consistent ids per page
        this._slugger.reset();

        const lines = markdown.split("\n");
        const headings: Heading[] = [];

        for (const line of lines)
        {
            const trimmed = line.trim();

            // not a heading
            if (!trimmed.startsWith("#"))
            {
                continue;
            }

            // count depth
            let depth = 0;

            while (trimmed[depth] === "#")
            {
                ++depth;
            }

            // skip h1 (page title)
            if (depth <= 1)
            {
                continue;
            }

            // get toc item values
            const text = trimmed.slice(depth).trim();
            const id = this._slugger.slugify(text);

            // add to toc list
            headings.push({ text, id, depth });
        }

        // build toc html
        const toc = this.buildHtml(headings);
        return toc;
    }
}
