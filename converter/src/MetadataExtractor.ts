import { ArticleMetadata } from "./ArticleMetadata.ts";
import { DateParser } from "./DateParser.ts";

// ================================================================
// Patterns
// ================================================================

// matches **Community:** r/SubName
const COMMUNITY_PATTERN = /\*\*Community:\*\*\s*(r\/\S+)/;

// matches **Date:** Month Day, Year
const DATE_PATTERN = /\*\*Date:\*\*\s*(.+?)$/;

// matches **Source:** https://...
const SOURCE_PATTERN = /\*\*Source:\*\*\s*(.+?)$/;

// matches # Title at the start of a line
const TITLE_PATTERN = /^#\s*/;

// ================================================================
// MetadataExtractor
// ================================================================

export class MetadataExtractor
{
    _dateParser: DateParser;

    constructor(dateParser: DateParser)
    {
        this._dateParser = dateParser;
    }

    extractTitle(lines: string[]): string
    {
        // line 0: # Title
        const titleLine = lines[0];
        const title = titleLine.replace(TITLE_PATTERN, "").trim();
        return title;
    }

    extractCommunity(metadataLine: string): string
    {
        const communityMatch = metadataLine.match(COMMUNITY_PATTERN);
        const community = communityMatch ? communityMatch[1] : "";
        return community;
    }

    extractDate(metadataLine: string): string
    {
        const dateMatch = metadataLine.match(DATE_PATTERN);
        const dateString = dateMatch ? dateMatch[1] : "";
        const date = this._dateParser.parse(dateString);
        return date;
    }

    extractSourceUrl(sourceLine: string): string
    {
        const sourceMatch = sourceLine.match(SOURCE_PATTERN);
        const sourceUrl = sourceMatch ? sourceMatch[1].trim() : "";
        return sourceUrl;
    }

    extract(lines: string[]): ArticleMetadata
    {
        const title = this.extractTitle(lines);

        // line 2: **Community:** r/SubName · ... · **Date:** Month Day, Year
        const metadataLine = lines[2];
        const community = this.extractCommunity(metadataLine);
        const date = this.extractDate(metadataLine);

        // line 4: **Source:** https://...
        const sourceLine = lines[4];
        const sourceUrl = this.extractSourceUrl(sourceLine);

        const articleMetadata = new ArticleMetadata (title, date, community, sourceUrl);
        return articleMetadata;
    }
}
