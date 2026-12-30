import GithubSlugger from "github-slugger";
import { VFS } from "./VFS.ts";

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

export class ArticlesGenerator
{
    _vfs: VFS;
    _slugger: GithubSlugger;

    constructor()
    {
        this._vfs = new VFS();
        this._slugger = new GithubSlugger();
    }

    slugify(text: string): string
    {
        const lowercase = text.toLowerCase();
        const slugged = this._slugger.slug(lowercase);
        return slugged;
    }

    getArticlePages(): string[]
    {
        const pagesDirectory = "../content/pages/";
        const allPages = this._vfs.getDirectories(pagesDirectory);
        const articlePages: string[] = [];

        for (const page of allPages)
        {
            const metadataPath = `../content/pages/${page}/metadata.json`;
            const content = this._vfs.readFile(metadataPath);
            const metadata = JSON.parse(content);

            if (metadata.template === "article" || metadata.template === "article-cover")
            {
                articlePages.push(page);
            }
        }

        return articlePages;
    }

    getSnippet(page: string): string
    {
        const filepath = `../content/pages/${page}/content.md`;
        const markdown = this._vfs.readFile(filepath);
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
            if (trimmed.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/))
            {
                continue;
            }

            // strip markdown formatting
            let clean = trimmed;
            clean = clean.replace(/\*\*(.+?)\*\*/g, "$1");
            clean = clean.replace(/\*(.+?)\*/g, "$1");
            clean = clean.replace(/`(.+?)`/g, "$1");
            clean = clean.replace(/\[(.+?)\]\(.+?\)/g, "$1");
            clean = clean.replace(/^>\s*/, "");

            text += clean + " ";

            if (text.length >= 140)
            {
                break;
            }
        }

        // trim and truncate
        text = text.trim();

        if (text.length > 140)
        {
            // truncate at word boundary
            const truncated = text.substring(0, 140);
            const lastSpace = truncated.lastIndexOf(" ");

            if (lastSpace > 0)
            {
                text = truncated.substring(0, lastSpace) + "...";
            }
            else
            {
                text = truncated + "...";
            }
        }

        return text;
    }

    sortByDate(articles: Article[]): void
    {
        articles.sort((a, b) =>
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
        });
    }

    buildCardsHtml(articles: Article[]): string
    {
        let html = "";

        for (const article of articles)
        {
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

    process(): { cards: string; toc: string; count: number }
    {
        // reset slugger for consistent ids
        this._slugger.reset();

        // find all article pages
        const articlePages = this.getArticlePages();

        // collect article data
        const articles: Article[] = [];

        for (const page of articlePages)
        {
            const metadataPath = `../content/pages/${page}/metadata.json`;
            const content = this._vfs.readFile(metadataPath);
            const metadata = JSON.parse(content);
            const article = new Article();

            article.page = page;
            article.title = metadata.title ?? page;
            article.date = metadata.date ?? "";
            article.author = metadata.author ?? "";
            article.snippet = this.getSnippet(page);
            article.slug = this.slugify(article.title);
            article.coverIndex = metadata.cover?.index ?? "";

            articles.push(article);
        }

        // sort newest first
        this.sortByDate(articles);

        // build html
        const cards = this.buildCardsHtml(articles);
        const toc = this.buildTocHtml(articles);

        return { cards, toc, count: articles.length };
    }
}
