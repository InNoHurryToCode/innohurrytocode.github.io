import { FileSystem } from "../FileSystem.ts";
import { MarkdownParser } from "../MarkdownParser.ts";
import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// ContentInjector
// ================================================================

export class ContentInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _markdownParser: MarkdownParser;
    _contentPath: string;

    constructor(fileSystem: FileSystem, markdownParser: MarkdownParser, contentPath: string)
    {
        this.type = "content";
        this._fileSystem = fileSystem;
        this._markdownParser = markdownParser;
        this._contentPath = contentPath;
    }

    inject(page: string, metadata: any): string
    {
        const filePath = this._fileSystem.joinPath(this._contentPath, "pages", page, "content.md");
        const markdown = this._fileSystem.readFile(filePath);
        const html = this._markdownParser.parse(markdown);
        return html;
    }
}
