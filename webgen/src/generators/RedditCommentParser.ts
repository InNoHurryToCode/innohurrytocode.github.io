import type { RedditComment } from "../RedditComment.ts";

// ================================================================
// Patterns
// ================================================================

// matches comment headers: **u/Username** · N points · Optional Date
const COMMENT_HEADER_PATTERN = /^\*\*u\/(.+?)\*\*\s*·\s*(\d+)\s*points?(?:\s*·\s*(.+))?$/;

// matches the ## Comments (N fetched) line
const COMMENTS_SECTION_PATTERN = /^## Comments/;

// matches horizontal rule separator
const SEPARATOR_PATTERN = /^---$/;

// matches blockquote prefix
const BLOCKQUOTE_PREFIX_PATTERN = /^> /;

// Windows carriage return to strip
const CARRIAGE_RETURN = "\r";

// ================================================================
// RedditCommentParser
// ================================================================

export class RedditCommentParser
{
    constructor()
    {
    }

    getBlockquoteDepth(line: string): number
    {
        let depth = 0;
        let position = 0;

        while (position < line.length)
        {
            // check for "> " pattern
            if (line[position] === ">" && position + 1 < line.length && line[position + 1] === " ")
            {
                ++depth;
                position += 2;
                continue;
            }

            // also handle ">" at end of line (empty blockquote continuation)
            if (line[position] === ">" && (position + 1 === line.length || line[position + 1] === ">"))
            {
                ++depth;
                position += 1;
                continue;
            }

            break;
        }

        return depth;
    }

    stripBlockquotePrefix(line: string, depth: number): string
    {
        let stripped = line;

        for (let level = 0; level < depth; ++level)
        {
            if (stripped.startsWith("> "))
            {
                stripped = stripped.slice(2);
            }
            else if (stripped.startsWith(">"))
            {
                stripped = stripped.slice(1);
            }
        }

        return stripped;
    }

    parseCommentHeader(line: string): { author: string; points: string; date: string } | null
    {
        const match = line.match(COMMENT_HEADER_PATTERN);

        if (!match)
        {
            return null;
        }

        const author = match[1];
        const points = match[2];
        const date = match[3] ?? "";

        return { author, points, date };
    }

    findCommentsSectionStart(lines: string[]): number
    {
        for (let index = 0; index < lines.length; ++index)
        {
            const trimmed = lines[index].trim();

            if (COMMENTS_SECTION_PATTERN.test(trimmed))
            {
                return index;
            }
        }

        return -1;
    }

    createComment(author: string, points: string, date: string): RedditComment
    {
        return {
            author: author,
            points: points,
            date: date,
            content: "",
            children: []
        };
    }

    appendContent(comment: RedditComment, line: string): void
    {
        if (comment.content.length > 0)
        {
            comment.content += "\n";
        }

        comment.content += line;
    }

    parse(markdown: string): RedditComment[]
    {
        const lines = markdown.split("\n");
        const commentsStart = this.findCommentsSectionStart(lines);

        if (commentsStart === -1)
        {
            return [];
        }

        const topLevelComments: RedditComment[] = [];

        // stack tracks the current comment at each depth
        // stack[0] = top-level comment, stack[1] = first reply, etc.
        const stack: RedditComment[] = [];
        let currentDepth = 0;

        for (let index = commentsStart + 1; index < lines.length; ++index)
        {
            const rawLine = lines[index].replace(CARRIAGE_RETURN, "");
            const trimmed = rawLine.trim();

            // skip empty lines (but preserve them in content if we have an active comment)
            if (trimmed === "")
            {
                if (stack.length > 0)
                {
                    this.appendContent(stack[stack.length - 1], "");
                }

                continue;
            }

            // detect depth from blockquote markers
            const depth = this.getBlockquoteDepth(trimmed);
            const strippedLine = this.stripBlockquotePrefix(trimmed, depth);

            // skip separator lines — they appear between comments but
            // don't reliably indicate thread boundaries. We use headers
            // at depth 0 to detect new top-level threads instead.
            if (depth === 0 && SEPARATOR_PATTERN.test(strippedLine))
            {
                continue;
            }

            // try to parse as a comment header
            const header = this.parseCommentHeader(strippedLine);

            if (header !== null)
            {
                // trim trailing empty lines from previous comment
                if (stack.length > 0)
                {
                    stack[stack.length - 1].content = stack[stack.length - 1].content.trimEnd();
                }

                const newComment = this.createComment(header.author, header.points, header.date);

                if (depth === 0)
                {
                    // new top-level comment — start a fresh thread
                    topLevelComments.push(newComment);
                    stack.length = 0;
                    stack.push(newComment);
                }
                else
                {
                    // reply — attach to parent
                    // pop stack back to parent depth (depth - 1)
                    while (stack.length > depth)
                    {
                        stack.pop();
                    }

                    if (stack.length > 0)
                    {
                        const parent = stack[stack.length - 1];
                        parent.children.push(newComment);
                    }
                    else
                    {
                        // orphaned reply (no parent in stack), treat as top-level
                        topLevelComments.push(newComment);
                    }

                    stack.push(newComment);
                }

                currentDepth = depth;
                continue;
            }

            // content line — append to the current comment at appropriate depth
            if (stack.length > 0)
            {
                // if the content is at a different depth than the current comment,
                // find the right comment in the stack
                while (stack.length > depth + 1 && depth > 0)
                {
                    stack.pop();
                }

                this.appendContent(stack[stack.length - 1], strippedLine);
            }
        }

        // trim trailing empty lines from the last comment
        if (stack.length > 0)
        {
            stack[stack.length - 1].content = stack[stack.length - 1].content.trimEnd();
        }

        return topLevelComments;
    }
}
