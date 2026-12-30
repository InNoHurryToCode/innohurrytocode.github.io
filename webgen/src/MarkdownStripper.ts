// ================================================================
// Markdown stripping patterns
// ================================================================

// matches **bold text** and captures the inner text
const BOLD_PATTERN = /\*\*(.+?)\*\*/g;

// matches *italic text* and captures the inner text
const ITALIC_PATTERN = /\*(.+?)\*/g;

// matches `inline code` and captures the inner text
const CODE_PATTERN = /`(.+?)`/g;

// matches [link text](url) and captures the link text
const LINK_PATTERN = /\[(.+?)\]\(.+?\)/g;

// matches blockquote prefix (> with optional whitespace)
const BLOCKQUOTE_PATTERN = /^>\s*/;

// ================================================================
// MarkdownStripper
// ================================================================

export class MarkdownStripper
{
    constructor()
    {
    }

    stripMarkdown(text: string): string
    {
        let clean = text;
        clean = clean.replace(BOLD_PATTERN, "$1");
        clean = clean.replace(ITALIC_PATTERN, "$1");
        clean = clean.replace(CODE_PATTERN, "$1");
        clean = clean.replace(LINK_PATTERN, "$1");
        clean = clean.replace(BLOCKQUOTE_PATTERN, "");
        return clean;
    }

    isGfmAlertMarker(line: string): boolean
    {
        if (!line.startsWith(">"))
        {
            return false;
        }

        return line.includes("[!");
    }

    truncateAtWord(text: string, maxLength: number): string
    {
        if (text.length <= maxLength)
        {
            return text;
        }

        const truncated = text.substring(0, maxLength);
        const lastSpace = truncated.lastIndexOf(" ");

        if (lastSpace > 0)
        {
            return truncated.substring(0, lastSpace) + "...";
        }

        return truncated + "...";
    }
}
