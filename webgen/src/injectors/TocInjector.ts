import type { Article } from "../Article.ts";
import { FileSystem } from "../FileSystem.ts";
import { IndexCardsGenerator } from "../generators/IndexCardsGenerator.ts";
import { TocGenerator } from "../generators/TocGenerator.ts";
import type { IContentInjector } from "./IContentInjector.ts";

export class TocInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _tocGenerator: TocGenerator;
    _indexCardsGenerator: IndexCardsGenerator;
    _contentPath: string;

    constructor(fileSystem: FileSystem, tocGenerator: TocGenerator, indexCardsGenerator: IndexCardsGenerator, contentPath: string)
    {
        this.type = "toc";
        this._fileSystem = fileSystem;
        this._tocGenerator = tocGenerator;
        this._indexCardsGenerator = indexCardsGenerator;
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

    inject(page: string, metadata: any): string
    {
        const template = metadata["template"] ?? "";

        switch (template)
        {
            case "index-articles":
                const articles = this._indexCardsGenerator.getArticles();
                return this.buildArticleTocHtml(articles);

            case "article":
            case "article-cover":
                const filePath = this._fileSystem.joinPath(this._contentPath, "pages", page, "content.md");
                const markdown = this._fileSystem.readFile(filePath);
                return this._tocGenerator.process(markdown);

            default:
                console.log(`Unsupported template for toc: ${template}`);
                return "";
        }
    }
}
