import type { IContentInjector } from "./IContentInjector.ts";

export class CommentsInjector implements IContentInjector
{
    type: string;
    _rootUrl: string;

    constructor(rootUrl: string)
    {
        this.type = "comments";
        this._rootUrl = rootUrl;
    }

    inject(page: string, metadata: any): string
    {
        const repo = "innohurrytocode/innohurrytocode.github.io";
        const themeUrl = this._rootUrl + "assets/css/giscus-light.css";

        const attributes = [
            'src="https://giscus.app/client.js"',
            `data-repo="${repo}"`,
            'data-repo-id="R_kgDOWcSNPA"',
            'data-category="Comments"',
            'data-category-id="DIC_kwDOWcSNPM4DOhYT"',
            'data-mapping="pathname"',
            'data-strict="1"',
            'data-reactions-enabled="0"',
            'data-emit-metadata="0"',
            'data-input-position="top"',
            `data-theme="${themeUrl}"`,
            'data-lang="en"',
            'data-loading="lazy"',
            'crossorigin="anonymous"',
            'async'
        ];

        const html = "<script " + attributes.join("\n  ") + "></script>";
        return html;
    }
}
