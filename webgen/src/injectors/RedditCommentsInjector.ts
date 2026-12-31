import { FileSystem } from "../FileSystem.ts";
import { RedditCommentsGenerator } from "../generators/RedditCommentsGenerator.ts";
import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// RedditCommentsInjector
// ================================================================

export class RedditCommentsInjector implements IContentInjector
{
    type: string;
    _fileSystem: FileSystem;
    _redditCommentsGenerator: RedditCommentsGenerator;
    _contentPath: string;

    constructor(fileSystem: FileSystem, redditCommentsGenerator: RedditCommentsGenerator, contentPath: string)
    {
        this.type = "reddit-comments";
        this._fileSystem = fileSystem;
        this._redditCommentsGenerator = redditCommentsGenerator;
        this._contentPath = contentPath;
    }

    inject(page: string, metadata: any): string
    {
        const commentsPath = this._fileSystem.joinPath(this._contentPath, "pages", page, "comments.json");

        if (!this._fileSystem.exists(commentsPath))
        {
            return "";
        }

        const commentsJson = this._fileSystem.readFile(commentsPath);
        const commentsData = JSON.parse(commentsJson);
        const comments = commentsData.comments ?? [];

        if (comments.length === 0)
        {
            return "";
        }

        const community = metadata["community"] ?? "";
        const sourceUrl = metadata["source"] ?? "";

        const html = this._redditCommentsGenerator.renderWithTree(comments, community, sourceUrl);
        return html;
    }
}
