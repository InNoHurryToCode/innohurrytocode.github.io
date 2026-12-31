import { ComponentLoader } from "../ComponentLoader.ts";
import type { RedditComment } from "../RedditComment.ts";
import { RedditCommentParser } from "./RedditCommentParser.ts";

// ================================================================
// Patterns
// ================================================================

// HTML entity escaping patterns
const AMPERSAND_PATTERN = /&/g;
const LESS_THAN_PATTERN = /</g;
const GREATER_THAN_PATTERN = />/g;

// ================================================================
// RedditCommentsGenerator
// ================================================================

export class RedditCommentsGenerator
{
    _componentLoader: ComponentLoader;
    _commentParser: RedditCommentParser;

    constructor(componentLoader: ComponentLoader, commentParser: RedditCommentParser)
    {
        this._componentLoader = componentLoader;
        this._commentParser = commentParser;
    }

    escapeHtml(text: string): string
    {
        let escaped = text;
        escaped = escaped.replace(AMPERSAND_PATTERN, "&amp;");
        escaped = escaped.replace(LESS_THAN_PATTERN, "&lt;");
        escaped = escaped.replace(GREATER_THAN_PATTERN, "&gt;");
        return escaped;
    }

    formatCommentContent(content: string): string
    {
        const lines = content.split("\n");
        let html = "";
        let currentParagraph = "";

        for (const line of lines)
        {
            if (line.trim() === "")
            {
                // end current paragraph
                if (currentParagraph.length > 0)
                {
                    html += `<p>${currentParagraph}</p>\n`;
                    currentParagraph = "";
                }

                continue;
            }

            // accumulate paragraph text
            if (currentParagraph.length > 0)
            {
                currentParagraph += "<br>";
            }

            currentParagraph += this.escapeHtml(line);
        }

        // close final paragraph
        if (currentParagraph.length > 0)
        {
            html += `<p>${currentParagraph}</p>\n`;
        }

        return html;
    }

    renderComment(comment: RedditComment, depth: number): string
    {
        // render children first
        let childrenHtml = "";

        for (const child of comment.children)
        {
            childrenHtml += this.renderComment(child, depth + 1);
        }

        // format content as paragraphs
        const contentHtml = this.formatCommentContent(comment.content);

        // determine if deeply nested comments should be collapsed
        const openAttribute = depth < 3 ? " open" : "";

        // load and fill comment component
        const commentTemplate = this._componentLoader.load("reddit-comment");
        const commentHtml = this._componentLoader.fill(commentTemplate, {
            AUTHOR: this.escapeHtml(comment.author),
            POINTS: comment.points,
            DATE: comment.date,
            CONTENT: contentHtml,
            CHILDREN: childrenHtml,
            OPEN: openAttribute
        });

        return commentHtml;
    }

    renderComments(comments: RedditComment[]): string
    {
        let html = "";

        for (const comment of comments)
        {
            html += this.renderComment(comment, 0);
        }

        return html;
    }

    process(markdown: string, community: string, sourceUrl: string): string
    {
        // parse comments from source markdown
        const comments = this._commentParser.parse(markdown);

        if (comments.length === 0)
        {
            return "";
        }

        // render all comments
        const commentsHtml = this.renderComments(comments);

        // wrap in tree component
        const treeTemplate = this._componentLoader.load("reddit-comment-tree");
        const treeHtml = this._componentLoader.fill(treeTemplate, {
            COMMUNITY: community,
            SOURCE_URL: sourceUrl,
            COMMENTS: commentsHtml
        });

        return treeHtml;
    }
}
