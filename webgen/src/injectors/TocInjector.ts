import { FileSystem } from "../FileSystem.ts";
import { IndexCardsGenerator } from "../generators/IndexCardsGenerator.ts";
import { TocGenerator } from "../generators/TocGenerator.ts";
import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// TocInjector
// ================================================================

export class TocInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _tocGenerator: TocGenerator;
    _articlesCardsGenerator: IndexCardsGenerator;
    _archiveCardsGenerator: IndexCardsGenerator;
    _contentPath: string;

    constructor(
        fileSystem: FileSystem,
        tocGenerator: TocGenerator,
        articlesCardsGenerator: IndexCardsGenerator,
        archiveCardsGenerator: IndexCardsGenerator,
        contentPath: string
    )
    {
        this.type = "toc";
        this._fileSystem = fileSystem;
        this._tocGenerator = tocGenerator;
        this._articlesCardsGenerator = articlesCardsGenerator;
        this._archiveCardsGenerator = archiveCardsGenerator;
        this._contentPath = contentPath;
    }

    buildArticleTocHtml(articles: Article[]): string
    {
        let html = "";

        for (const article of articles)
        {
            html += `<li><a href="#${article.slug}">${article.title}</a></li>\n`;
        }

        return html;
    }

    injectArticlesIndex(): string
    {
        const articles = this._articlesCardsGenerator.getArticles();
        const html = this.buildArticleTocHtml(articles);
        return html;
    }

    injectArchiveIndex(): string
    {
        const articles = this._archiveCardsGenerator.getArticles();
        const html = this.buildArticleTocHtml(articles);
        return html;
    }

    injectArticle(page: string): string
    {
        const filePath = this._fileSystem.joinPath(this._contentPath, "pages", page, "content.md");
        const markdown = this._fileSystem.readFile(filePath);
        const html = this._tocGenerator.process(markdown);
        return html;
    }

    inject(page: string, metadata: any): string
    {
        const template = metadata["template"] ?? "";

        switch (template)
        {
            case "index-articles":
                return this.injectArticlesIndex();

            case "archive-index":
                return this.injectArchiveIndex();

            case "article":
            case "article-cover":
            case "reddit":
                return this.injectArticle(page);

            default:
                console.log(`Unsupported template for toc: ${template}`);
                return "";
        }
    }
}
