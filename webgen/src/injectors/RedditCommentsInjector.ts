import { FileSystem } from "../FileSystem.ts";
import { RedditCommentsGenerator } from "../generators/RedditCommentsGenerator.ts";
import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// Patterns
// ================================================================

// matches **Source:** URL in the source markdown header (line 4)
const SOURCE_URL_PATTERN = /\*\*Source:\*\*\s*(.+?)$/;

// ================================================================
// RedditCommentsInjector
// ================================================================

export class RedditCommentsInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _redditCommentsGenerator: RedditCommentsGenerator;
    _sourceFolder: string;
    _sourceUrlMap: Map<string, string> | null;

    constructor(fileSystem: FileSystem, redditCommentsGenerator: RedditCommentsGenerator, sourceFolder: string)
    {
        this.type = "reddit-comments";
        this._fileSystem = fileSystem;
        this._redditCommentsGenerator = redditCommentsGenerator;
        this._sourceFolder = sourceFolder;
        this._sourceUrlMap = null;
    }

    buildSourceUrlMap(): Map<string, string>
    {
        const urlMap = new Map<string, string>();

        if (!this._fileSystem.exists(this._sourceFolder))
        {
            console.log(`Warning: Reddit source folder not found: ${this._sourceFolder}`);
            return urlMap;
        }

        const allFiles = this._fileSystem.getFiles(this._sourceFolder);

        for (const fileName of allFiles)
        {
            if (!fileName.endsWith(".md"))
            {
                continue;
            }

            const filePath = this._fileSystem.joinPath(this._sourceFolder, fileName);
            const content = this._fileSystem.readFile(filePath);
            const lines = content.split("\n");

            // source URL is on line 4 (index 4): **Source:** https://...
            if (lines.length < 5)
            {
                continue;
            }

            const sourceLine = lines[4].replace("\r", "");
            const sourceMatch = sourceLine.match(SOURCE_URL_PATTERN);

            if (sourceMatch)
            {
                const sourceUrl = sourceMatch[1].trim();
                urlMap.set(sourceUrl, filePath);
            }
        }

        return urlMap;
    }

    getSourceUrlMap(): Map<string, string>
    {
        if (this._sourceUrlMap !== null)
        {
            return this._sourceUrlMap;
        }

        this._sourceUrlMap = this.buildSourceUrlMap();
        return this._sourceUrlMap;
    }

    findSourceFile(metadata: any): string | null
    {
        // try sourceFile field first (set by updated converter)
        const sourceFile = metadata["sourceFile"] ?? "";

        if (sourceFile !== "")
        {
            const filePath = this._fileSystem.joinPath(this._sourceFolder, sourceFile);

            if (this._fileSystem.exists(filePath))
            {
                return filePath;
            }
        }

        // fall back to source URL lookup
        const sourceUrl = metadata["source"] ?? "";

        if (sourceUrl === "")
        {
            return null;
        }

        const urlMap = this.getSourceUrlMap();
        const filePath = urlMap.get(sourceUrl);

        return filePath ?? null;
    }

    inject(page: string, metadata: any): string
    {
        const sourceFilePath = this.findSourceFile(metadata);

        if (sourceFilePath === null)
        {
            console.log(`No source file found for reddit comments: ${page}`);
            return "";
        }

        const sourceMarkdown = this._fileSystem.readFile(sourceFilePath);
        const community = metadata["community"] ?? "";
        const sourceUrl = metadata["source"] ?? "";

        const html = this._redditCommentsGenerator.process(sourceMarkdown, community, sourceUrl);
        return html;
    }
}
