import type { IContentInjector } from "./ContentInjectors.ts";
import { FileSystem } from "./FileSystem.ts";

export class PageGenerator
{
    _fileSystem: FileSystem;
    _injectors: Map<string, IContentInjector>;

    constructor(fileSystem: FileSystem, injectors: IContentInjector[])
    {
        this._fileSystem = fileSystem;
        this._injectors = new Map();

        for (const injector of injectors)
        {
            this._injectors.set(injector.type, injector);
        }
    }

    getTemplateHtml(templateName: string): string
    {
        const filepath = `../content/templates/${templateName}/template.html`;
        const content = this._fileSystem.readFile(filepath);
        return content;
    }

    // returns parsed JSON — type is any because template metadata varies
    getTemplateMetadata(templateName: string): any
    {
        const filepath = `../content/templates/${templateName}/metadata.json`;
        const content = this._fileSystem.readFile(filepath);
        const json = JSON.parse(content);
        return json;
    }

    // returns parsed JSON — type is any because page metadata varies
    getContentMetadata(page: string): any
    {
        const filepath = `../content/pages/${page}/metadata.json`;
        const content = this._fileSystem.readFile(filepath);
        const json = JSON.parse(content);
        return json;
    }

    getInjectContent(page: string, type: string, metadata: any): string
    {
        const injector = this._injectors.get(type);

        if (!injector)
        {
            console.log(`Unsupported type ${type} on page ${page}`);
            return "";
        }

        return injector.inject(page, metadata);
    }

    generateHtml(page: string): string
    {
        // load page metadata
        const contentMetadata = this.getContentMetadata(page);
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
