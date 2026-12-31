import { ComponentLoader } from "../ComponentLoader.ts";
import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// CommentsInjector
// ================================================================

export class CommentsInjector implements IContentInjector
{
    type: string;
    _rootUrl: string;
    _componentLoader: ComponentLoader;

    constructor(rootUrl: string, componentLoader: ComponentLoader)
    {
        this.type = "comments";
        this._rootUrl = rootUrl;
        this._componentLoader = componentLoader;
    }

    inject(page: string, metadata: any): string
    {
        const themeUrl = this._rootUrl + "assets/css/giscus-light.css";
        const commentTemplate = this._componentLoader.load("giscus-comments");

        const html = this._componentLoader.fill(commentTemplate, {
            REPO: "innohurrytocode/innohurrytocode.github.io",
            REPO_ID: "R_kgDOWcSNPA",
            CATEGORY: "Comments",
            CATEGORY_ID: "DIC_kwDOWcSNPM4DOhYT",
            THEME_URL: themeUrl
        });

        return html;
    }
}
