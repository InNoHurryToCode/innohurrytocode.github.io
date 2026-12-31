import { Article } from "../Article.ts";
import { ComponentLoader } from "../ComponentLoader.ts";
import { FileSystem } from "../FileSystem.ts";
import type { IndexCardsResult } from "../IndexCardsResult.ts";
import { MarkdownStripper } from "../MarkdownStripper.ts";
import { Slugger } from "../Slugger.ts";

// ================================================================
// Types
// ================================================================

type PageFilter = ((pageName: string) => boolean) | null;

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
    _componentLoader: ComponentLoader;
    _contentPath: string;
    _pageFilter: PageFilter;
    _cachedArticles: Article[] | null;

    constructor(
        fileSystem: FileSystem,
        slugger: Slugger,
        markdownStripper: MarkdownStripper,
        componentLoader: ComponentLoader,
        contentPath: string,
        pageFilter: PageFilter
    )
    {
        this._fileSystem = fileSystem;
        this._slugger = slugger;
        this._markdownStripper = markdownStripper;
        this._componentLoader = componentLoader;
        this._contentPath = contentPath;
        this._pageFilter = pageFilter;
        this._cachedArticles = null;
    }

    isArticleTemplate(template: string): boolean
    {
        return template === "article" || template === "article-cover" || template === "reddit";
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

            if (!this.isArticleTemplate(metadata.template))
            {
                continue;
            }

            if (this._pageFilter !== null && !this._pageFilter(page))
            {
                continue;
            }

            articlePages.push(page);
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
        // build image portion
        let imageHtml = "";

        if (article.coverIndex !== "")
        {
            const imageTemplate = this._componentLoader.load("article-card-image");
            imageHtml = this._componentLoader.fill(imageTemplate, {
                COVER_INDEX: article.coverIndex,
                TITLE: article.title
            });
        }
        else
        {
            imageHtml = this._componentLoader.load("article-card-placeholder");
        }

        // build full card
        const cardTemplate = this._componentLoader.load("article-card");
        const cardHtml = this._componentLoader.fill(cardTemplate, {
            SLUG: article.slug,
            PAGE: article.page,
            TITLE: article.title,
            DATE: article.date,
            AUTHOR: article.author,
            SNIPPET: article.snippet,
            IMAGE: imageHtml
        });

        return cardHtml;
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
