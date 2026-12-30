import GithubSlugger from "github-slugger";
import { FileSystem } from "./FileSystem.ts";

// ================================================================
// Types
// ================================================================

class Article
{
    page: string;
    title: string;
    date: string;
    author: string;
    snippet: string;
    slug: string;
    coverIndex: string;

    constructor()
    {
        this.page = "";
        this.title = "";
        this.date = "";
        this.author = "";
        this.snippet = "";
        this.slug = "";
        this.coverIndex = "";
    }
}

export interface ArticlesResult
{
    cards: string;
    toc: string;
    count: number;
}

// ================================================================
// Markdown stripping patterns
// ================================================================

// matches **bold text** and captures the inner text
const BOLD_PATTERN = /\*\*(.+?)\*\*/g;

// matches *italic text* and captures the inner text
const ITALIC_PATTERN = /\*(.+?)\*/g;

// matches `inline code` and captures the inner text
const CODE_PATTERN = /`(.+?)`/g;

// matches [link text](url) and captures the link text
const LINK_PATTERN = /\[(.+?)\]\(.+?\)/g;

// matches blockquote prefix (> with optional whitespace)
const BLOCKQUOTE_PATTERN = /^>\s*/;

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

function isGfmAlertMarker(line: string): boolean
{
    if (!line.startsWith(">"))
    {
        return false;
    }

    return line.includes("[!");
}

function stripMarkdown(text: string): string
{
    let clean = text;
    clean = clean.replace(BOLD_PATTERN, "$1");
    clean = clean.replace(ITALIC_PATTERN, "$1");
    clean = clean.replace(CODE_PATTERN, "$1");
    clean = clean.replace(LINK_PATTERN, "$1");
    clean = clean.replace(BLOCKQUOTE_PATTERN, "");
    return clean;
}

function truncateAtWord(text: string, maxLength: number): string
{
    if (text.length <= maxLength)
    {
        return text;
    }

    const truncated = text.substring(0, maxLength);
    const lastSpace = truncated.lastIndexOf(" ");

    if (lastSpace > 0)
    {
        return truncated.substring(0, lastSpace) + "...";
    }

    return truncated + "...";
}

// ================================================================
// ArticlesGenerator
// ================================================================

export class ArticlesGenerator
{
    _fileSystem: FileSystem;
    _slugger: GithubSlugger;

    constructor(fileSystem: FileSystem)
    {
        this._fileSystem = fileSystem;
        this._slugger = new GithubSlugger();
    }

    slugify(text: string): string
    {
        const lowercase = text.toLowerCase();
        const slugged = this._slugger.slug(lowercase);
        return slugged;
    }

    isArticleTemplate(template: string): boolean
    {
        return template === "article" || template === "article-cover";
    }

    getArticlePages(): string[]
    {
        const pagesDirectory = "../content/pages/";
        const allPages = this._fileSystem.getDirectories(pagesDirectory);
        const articlePages: string[] = [];

        for (const page of allPages)
        {
            const metadataPath = `../content/pages/${page}/metadata.json`;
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
        const filepath = `../content/pages/${page}/content.md`;
        const markdown = this._fileSystem.readFile(filepath);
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
            if (isGfmAlertMarker(trimmed))
            {
                continue;
            }

            // strip markdown and accumulate
            const clean = stripMarkdown(trimmed);
            text += clean + " ";

            if (text.length >= 140)
            {
                break;
            }
        }

        text = text.trim();
        text = truncateAtWord(text, 140);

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

    buildTocHtml(articles: Article[]): string
    {
        let html = "";

        for (const article of articles)
        {
            html += `<li><a href="#${article.slug}">${article.title}</a></li>\n`;
        }

        return html;
    }

    loadArticle(page: string): Article
    {
        const metadataPath = `../content/pages/${page}/metadata.json`;
        const content = this._fileSystem.readFile(metadataPath);
        const metadata = JSON.parse(content);
        const article = new Article();

        article.page = page;
        article.title = metadata.title ?? page;
        article.date = metadata.date ?? "";
        article.author = metadata.author ?? "";
        article.snippet = this.getSnippet(page);
        article.slug = this.slugify(article.title);
        article.coverIndex = metadata.cover?.index ?? "";

        return article;
    }

    process(): ArticlesResult
    {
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

        // build html
        const cards = this.buildCardsHtml(articles);
        const toc = this.buildTocHtml(articles);

        return { cards, toc, count: articles.length };
    }
}
