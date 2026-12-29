import { MarkdownParser } from "./MarkdownParser.ts";
import { NodePackage } from "./NodePackage.ts"
import { TocGenerator } from "./TocGenerator.ts";
import { VFS } from "./VFS.ts";

export class PageGenerator
{
    _vfs: VFS;
    _parser: MarkdownParser;
    _nodePackage: NodePackage;
    _tocGenerator: TocGenerator;

    constructor(rootUrl: string)
    {
        this._vfs = new VFS();
        this._parser = new MarkdownParser(rootUrl);
        this._nodePackage = new NodePackage();
        this._tocGenerator = new TocGenerator();
    };

    init(): void
    {
        this._nodePackage.init();
    }

    getGenerator(): string
    {
        const generator = `${this._nodePackage.author}/${this._nodePackage.name} v${this._nodePackage.version}`;
        return generator;
    }

    getContentMarkdown(page: string): string
    {
        const filepath = `../content/pages/${page}/content.md`;
        const content = this._vfs.readFile(filepath);
        return content;
    }

    getContentToc(page: string): string
    {
        const markdown = this.getContentMarkdown(page);
        const html = this._tocGenerator.process(markdown);
        return html;
    }

    getContentHtml(page: string): string
    {
        const filepath = `../content/pages/${page}/content.md`;
        const content = this._vfs.readFile(filepath);
        const html = this._parser.parse(content);
        return html;
    }

    getContentMetada(page: string): any
    {
        const filepath = `../content/pages/${page}/metadata.json`;
        const content = this._vfs.readFile(filepath);
        const json = JSON.parse(content);
        return json;
    }

    getTemplateHtml(templateName: string): string
    {
        const filepath = `../content/templates/${templateName}/template.html`;
        const content = this._vfs.readFile(filepath);
        return content;
    }

    getTemplateMetadata(templateName: string): any
    {
        const filepath = `../content/templates/${templateName}/metadata.json`;
        const content = this._vfs.readFile(filepath);
        const json = JSON.parse(content);
        return json;
    }

    getGiscusComments(): string
    {
        const repo = "innohurrytocode/innohurrytocode.github.io";
        const html = ""
            + '<script src="https://giscus.app/client.js"'
            + `  data-repo="${repo}"`
            + '  data-repo-id="R_kgDOWcSNPA"'
            + '  data-category="Comments"'
            + '  data-category-id="DIC_kwDOWcSNPM4DOhYT"'
            + '  data-mapping="pathname"'
            + '  data-strict="1"'
            + '  data-reactions-enabled="0"'
            + '  data-emit-metadata="0"'
            + '  data-input-position="top"'
            + '  data-theme="preferred_color_scheme"'
            + '  data-lang="en"'
            + '  data-loading="lazy"'
            + '  crossorigin="anonymous"'
            + '  async>'
            + '</script>';
        return html;
    }

    getInjectContent(page: string, type: string, metadata: Record<string, string>): string
    {
        let value = "";

        switch (type)
        {
            // inject name of this generator
            case "generator":
                value = this.getGenerator();
                break;

            // inject webpage title
            case "title":
                value = metadata["title"] ?? "";
                break;

            // inject content author
            case "author":
                value = metadata["author"] ?? "";
                break;

            // inject content date
            case "date":
                value = metadata["date"] ?? "";
                break;

            // inject table of contents
            case "toc":
                value = this.getContentToc(page);
                break;

            // inject page content
            case "content":
                value = this.getContentHtml(page);
                break;

            // inject giscus comments
            case "comments":
                value = this.getGiscusComments();
                break;

            // error
            default:
                console.log(`Unsupported type ${type} on page ${page}`);
        }

        return value;
    }

    generateHtml(page: string): string
    {
        // load page metadata
        const contentMetadata = this.getContentMetada(page);
        const templateName = contentMetadata.template;

        // load template
        const templateHtml = this.getTemplateHtml(templateName);
        const templateMetadata = this.getTemplateMetadata(templateName);

        // inject content into template
        let result = templateHtml;

        for (const type in templateMetadata.replace)
        {
            const toReplace = templateMetadata.replace[type];
            const toInject = this.getInjectContent(page, type, contentMetadata);
            result = result.replaceAll(toReplace, toInject);
        }

        return result;
    }
}
