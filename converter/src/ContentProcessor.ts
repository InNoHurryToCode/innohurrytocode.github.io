import { InlineImage } from "./InlineImage.ts";

// ================================================================
// Patterns
// ================================================================

// matches Reddit image URLs, optionally inside markdown links
const REDDIT_IMAGE_PATTERN = /(\[([^\]]*)\]\()?(https:\/\/preview\.redd\.it\/[^\s)]+\.(png|jpg|jpeg|webp)[^\s)]*)\)?/g;

// ================================================================
// ContentProcessor
// ================================================================

export class ContentProcessor
{
    constructor()
    {
    }

    stripHeader(lines: string[]): string[]
    {
        // remove first 7 lines (title, blank, metadata, blank, source, blank, ---)
        const contentLines = lines.slice(7);
        return contentLines;
    }

    findCommentsIndex(lines: string[]): number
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

    stripComments(lines: string[]): string[]
    {
        const commentsIndex = this.findCommentsIndex(lines);

        if (commentsIndex === -1)
        {
            return lines;
        }

        // also strip trailing blank lines and line divider before the comments section
        let endIndex = commentsIndex - 2;

        while (endIndex > 0 && lines[endIndex - 1].trim() === "")
        {
            --endIndex;
        }

        const contentLines = lines.slice(0, endIndex);
        return contentLines;
    }

    demoteHeadings(lines: string[]): string[]
    {
        const demotedLines: string[] = [];

        for (const line of lines)
        {
            if (line.startsWith("#"))
            {
                demotedLines.push("#" + line);
            }
            else
            {
                demotedLines.push(line);
            }
        }

        return demotedLines;
    }

    replaceImageUrls(content: string, assetsPath: string, inlineImages: InlineImage[]): string
    {
        if (inlineImages.length === 0)
        {
            return content;
        }

        let imageIndex = 0;

        const replacedContent = content.replace(REDDIT_IMAGE_PATTERN, (match, linkPrefix, linkText) =>
        {
            if (imageIndex >= inlineImages.length)
            {
                return match;
            }

            const image = inlineImages[imageIndex];
            const localPath = `${assetsPath}/img${image.number}${image.extension}`;
            ++imageIndex;

            if (linkPrefix)
            {
                return `![${linkText}](${localPath})`;
            }

            return `![](${localPath})`;
        });

        return replacedContent;
    }

    process(lines: string[], assetsPath: string, inlineImages: InlineImage[]): string
    {
        let processedLines = this.stripHeader(lines);
        processedLines = this.stripComments(processedLines);
        processedLines = this.demoteHeadings(processedLines);

        let content = processedLines.join("\n").trim() + "\n";
        content = this.replaceImageUrls(content, assetsPath, inlineImages);

        return content;
    }
}
