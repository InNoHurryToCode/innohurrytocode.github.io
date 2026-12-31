// ================================================================
// CommentExtractor
// ================================================================

export class CommentExtractor
{
    constructor()
    {
    }

    findCommentsStart(lines: string[]): number
    {
        for (let index = 0; index < lines.length; ++index)
        {
            const trimmed = lines[index].trim();

            if (trimmed.startsWith("## Comments"))
            {
                return index;
            }
        }

        return -1;
    }

    extract(lines: string[]): string[]
    {
        const commentsStart = this.findCommentsStart(lines);

        if (commentsStart === -1)
        {
            return [];
        }

        // return everything after the ## Comments line
        const commentLines = lines.slice(commentsStart + 1);
        return commentLines;
    }
}
