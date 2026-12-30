import { Article } from "../Article.ts";
import { FileSystem } from "../FileSystem.ts";
import { MarkdownStripper } from "../MarkdownStripper.ts";
import { Slugger } from "../Slugger.ts";

// ================================================================
// Types
// ================================================================

export interface IndexCardsResult
{
    cards: string;
    count: number;
}

// ================================================================
// Helper functions
// ================================================================

function compareByDate(a: Article, b: Article): number
{
    // newest first
    if (a.date > b.date)
    {
        return -1;
    }

    if (a.date < b.date)
    {
        return 1;
    }

    // same date: alphabetical by folder name
    return a.page.localeCompare(b.page);
}

// ================================================================
// IndexCardsGenerator
// ================================================================

export class IndexCardsGenerator
{
    _fileSystem: FileSystem;
    _slugger: Slugger;
    _markdownStripper: MarkdownStripper;
    _contentPath: string;
    _cachedArticles: Article[] | null;

    constructor(fileSystem: FileSystem, slugger: Slugger, markdownStripper: MarkdownStripper, contentPath: string)
    {
        this._fileSystem = fileSystem;
        this._slugger = slugger;
        this._markdownStripper = markdownStripper;
        this._contentPath = contentPath;
        this._cachedArticles = null;
    }

    isArticleTemplate(template: string): boolean
    {
        return template === "article" || template === "article-cover";
    }

    getArticlePages(): string[]
    {
        const pagesDirectory = this._fileSystem.joinPath(this._contentPath, "pages");
        const allPages = this._fileSystem.getDirectories(pagesDirectory);
        const articlePages: string[] = [];

        for (const page of allPages)
        {
            const metadataPath = this._fileSystem.joinPath(pagesDirectory, page, "metadata.json");
            const content = this._fileSystem.readFile(metadataPath);
            const metadata = JSON.parse(content);

            if (this.isArticleTemplate(metadata.template))
            {
                articlePages.push(page);
            }
        }

        return articlePages;
    }

    getSnippet(page: string): string
    {
        const filePath = this._fileSystem.joinPath(this._contentPath, "pages", page, "content.md");
        const markdown = this._fileSystem.readFile(filePath);
        const lines = markdown.split("\n");

        let text = "";

        for (const line of lines)
        {
            const trimmed = line.trim();

            // skip headings
            if (trimmed.startsWith("#"))
            {
                continue;
            }

            // skip empty lines
            if (trimmed.length === 0)
            {
                continue;
            }

            // skip GFM alert markers
            if (this._markdownStripper.isGfmAlertMarker(trimmed))
            {
                continue;
            }

            // strip markdown and accumulate
            const clean = this._markdownStripper.stripMarkdown(trimmed);
            text += clean + " ";

            if (text.length >= 140)
            {
                break;
            }
        }

        text = text.trim();
        text = this._markdownStripper.truncateAtWord(text, 140);

        return text;
    }

    buildCardHtml(article: Article): string
    {
        let html = "";

        html += `<div class="card card-horizontal" id="${article.slug}">\n`;
        html += `  <div class="card-body">\n`;
        html += `    <h3 class="card-title" style="margin-top:0"><a href="/${article.page}.html" class="article-title-link">${article.title}</a></h3>\n`;
        html += `    <p class="article-date">${article.date} · ${article.author}</p>\n`;
        html += `    <p class="card-text">${article.snippet}</p>\n`;
        html += `  </div>\n`;

        if (article.coverIndex !== "")
        {
            html += `  <div class="card-img-wrapper"><img class="card-img" src="/${article.coverIndex}" alt="${article.title}"></div>\n`;
        }
        else
        {
            html += `  <div class="card-img-placeholder"></div>\n`;
        }

        html += `</div>\n\n`;

        return html;
    }

    buildCardsHtml(articles: Article[]): string
    {
        let html = "";

        for (const article of articles)
        {
            html += this.buildCardHtml(article);
        }

        return html;
    }

    loadArticle(page: string): Article
    {
        const metadataPath = this._fileSystem.joinPath(this._contentPath, "pages", page, "metadata.json");
        const content = this._fileSystem.readFile(metadataPath);
        const metadata = JSON.parse(content);
        const article = new Article();

        article.page = page;
        article.title = metadata.title ?? page;
        article.date = metadata.date ?? "";
        article.author = metadata.author ?? "";
        article.snippet = this.getSnippet(page);
        article.slug = this._slugger.slugify(article.title);
        article.coverIndex = metadata.cover?.index ?? "";

        return article;
    }

    getArticles(): Article[]
    {
        if (this._cachedArticles !== null)
        {
            return this._cachedArticles;
        }

        // reset slugger for consistent ids
        this._slugger.reset();

        // find all article pages
        const articlePages = this.getArticlePages();

        // load article data
        const articles: Article[] = [];

        for (const page of articlePages)
        {
            const article = this.loadArticle(page);
            articles.push(article);
        }

        // sort newest first
        articles.sort(compareByDate);

        this._cachedArticles = articles;
        return articles;
    }

    process(): IndexCardsResult
    {
        const articles = this.getArticles();
        const cards = this.buildCardsHtml(articles);

        return { cards, count: articles.length };
    }
}
