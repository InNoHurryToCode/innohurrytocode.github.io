import type { ArticlesResult } from "./ArticlesGenerator.ts";
import { ArticlesGenerator } from "./ArticlesGenerator.ts";
import { FileSystem } from "./FileSystem.ts";
import { MarkdownParser } from "./MarkdownParser.ts";
import { NodePackage } from "./NodePackage.ts";
import { TocGenerator } from "./TocGenerator.ts";

// ================================================================
// Interface
// ================================================================

export interface IContentInjector
{
    type: string;
    inject(page: string, metadata: any): string;
}

// ================================================================
// RootUrlInjector
// ================================================================

export class RootUrlInjector implements IContentInjector
{
    type: string;
    _rootUrl: string;

    constructor(rootUrl: string)
    {
        this.type = "rooturl";
        this._rootUrl = rootUrl;
    }

    inject(page: string, metadata: any): string
    {
        return this._rootUrl;
    }
}

// ================================================================
// GeneratorInjector
// ================================================================

export class GeneratorInjector implements IContentInjector
{
    type: string;
    _nodePackage: NodePackage;

    constructor(nodePackage: NodePackage)
    {
        this.type = "generator";
        this._nodePackage = nodePackage;
    }

    inject(page: string, metadata: any): string
    {
        const generator = `${this._nodePackage.author}/${this._nodePackage.name} v${this._nodePackage.version}`;
        return generator;
    }
}

// ================================================================
// MetadataFieldInjector
// ================================================================

export class MetadataFieldInjector implements IContentInjector
{
    type: string;
    _field: string;

    constructor(type: string, field: string)
    {
        this.type = type;
        this._field = field;
    }

    inject(page: string, metadata: any): string
    {
        return metadata[this._field] ?? "";
    }
}

// ================================================================
// CoverBannerInjector
// ================================================================

export class CoverBannerInjector implements IContentInjector
{
    type: string;

    constructor()
    {
        this.type = "cover-banner";
    }

    inject(page: string, metadata: any): string
    {
        return metadata["cover"]?.["banner"] ?? "";
    }
}

// ================================================================
// TocInjector
// ================================================================

export class TocInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _tocGenerator: TocGenerator;
    _articlesGenerator: ArticlesGenerator;
    _articlesResult: ArticlesResult | null;

    constructor(fileSystem: FileSystem, tocGenerator: TocGenerator, articlesGenerator: ArticlesGenerator)
    {
        this.type = "toc";
        this._fileSystem = fileSystem;
        this._tocGenerator = tocGenerator;
        this._articlesGenerator = articlesGenerator;
        this._articlesResult = null;
    }

    getArticlesResult(): ArticlesResult
    {
        if (this._articlesResult === null)
        {
            this._articlesResult = this._articlesGenerator.process();
        }

        return this._articlesResult;
    }

    inject(page: string, metadata: any): string
    {
        const template = metadata["template"] ?? "";

        switch (template)
        {
            case "index-articles":
                return this.getArticlesResult().toc;

            case "article":
            case "article-cover":
                const filepath = `../content/pages/${page}/content.md`;
                const markdown = this._fileSystem.readFile(filepath);
                return this._tocGenerator.process(markdown);

            default:
                console.log(`Unsupported template for toc: ${template}`);
                return "";
        }
    }
}

// ================================================================
// ContentInjector
// ================================================================

export class ContentInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _markdownParser: MarkdownParser;

    constructor(fileSystem: FileSystem, markdownParser: MarkdownParser)
    {
        this.type = "content";
        this._fileSystem = fileSystem;
        this._markdownParser = markdownParser;
    }

    inject(page: string, metadata: any): string
    {
        const filepath = `../content/pages/${page}/content.md`;
        const markdown = this._fileSystem.readFile(filepath);
        const html = this._markdownParser.parse(markdown);
        return html;
    }
}

// ================================================================
// ArticlesInjector
// ================================================================

export class ArticlesInjector implements IContentInjector
{
    type: string;
    _articlesGenerator: ArticlesGenerator;
    _articlesResult: ArticlesResult | null;

    constructor(articlesGenerator: ArticlesGenerator)
    {
        this.type = "articles";
        this._articlesGenerator = articlesGenerator;
        this._articlesResult = null;
    }

    getArticlesResult(): ArticlesResult
    {
        if (this._articlesResult === null)
        {
            this._articlesResult = this._articlesGenerator.process();
        }

        return this._articlesResult;
    }

    inject(page: string, metadata: any): string
    {
        return this.getArticlesResult().cards;
    }
}

// ================================================================
// CommentsInjector
// ================================================================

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
