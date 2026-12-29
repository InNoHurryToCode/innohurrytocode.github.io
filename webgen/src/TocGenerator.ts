import GithubSlugger from "github-slugger";

export class TocGenerator
{
    _slugger: GithubSlugger

    constructor()
    {
        this._slugger = new GithubSlugger();
    }

    slugify(text: string): string
    {
        const lowercase = text.toLowerCase();
        const slugged = this._slugger.slug(lowercase);
        return slugged;
    }

    buildHtml(headings: { text: string; id: string; depth: number }[]): string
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
        let prevDepth = root.depth;
 
        for (const heading of headings)
        {
            while (prevDepth < heading.depth)
            {
                html += `<ul class="nh-toc-sub">\n`;
                ++prevDepth;
            }
 
            while (prevDepth > heading.depth)
            {
                html += `</ul>\n`;
                --prevDepth;
            }
 
            html += `<li><a href="#${heading.id}">${heading.text}</a></li>\n`;
        }
 
        while (prevDepth > root.depth)
        {
            html += `</ul>\n`;
            --prevDepth;
        }
 
        return html;
    }
 
    process(markdown: string): string
    {
        const lines = markdown.split("\n");
        const headings: { text: string; id: string; depth: number }[] = [];
 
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
            const id = this.slugify(text);
 
            // add to toc list
            headings.push({ text, id, depth });
        }
 
        // build toc html
        const toc = this.buildHtml(headings);
        return toc;
    }
}
