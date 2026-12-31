// ================================================================
// Patterns
// ================================================================

// matches comment headers: **u/Username** · N points · Optional Date
const COMMENT_HEADER_PATTERN = /^\*\*u\/(.+?)\*\*\s*·\s*(-?\d+)\s*points?(?:\s*·\s*(.+))?$/;

// matches horizontal rule separator
const SEPARATOR_PATTERN = /^---$/;

// ================================================================
// Types
// ================================================================

export interface ParsedComment
{
    author: string;
    points: string;
    date: string;
    content: string;
    children: ParsedComment[];
}

// ================================================================
// CommentParser
// ================================================================

export class CommentParser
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
            if (line[position] === ">" && position + 1 < line.length && line[position + 1] === " ")
            {
                ++depth;
                position += 2;
                continue;
            }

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

    createComment(author: string, points: string, date: string): ParsedComment
    {
        return {
            author: author,
            points: points,
            date: date,
            content: "",
            children: []
        };
    }

    appendContent(comment: ParsedComment, line: string): void
    {
        if (comment.content.length > 0)
        {
            comment.content += "\n";
        }

        comment.content += line;
    }

    parse(commentLines: string[]): ParsedComment[]
    {
        const topLevelComments: ParsedComment[] = [];
        const stack: ParsedComment[] = [];

        for (const rawLine of commentLines)
        {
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

            // skip separator lines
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
                    // new top-level comment
                    topLevelComments.push(newComment);
                    stack.length = 0;
                    stack.push(newComment);
                }
                else
                {
                    // reply — attach to parent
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
                        topLevelComments.push(newComment);
                    }

                    stack.push(newComment);
                }

                continue;
            }

            // content line — append to current comment
            if (stack.length > 0)
            {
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
