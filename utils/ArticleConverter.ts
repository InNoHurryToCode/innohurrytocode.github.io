import * as fs from "fs";
import * as path from "path";

/*
 * ArticleConverter
 * Converts Reddit thread markdown files into webgen page format.
 *
 * Usage: npx tsx ArticleConverter.ts
 * Run from the webgen directory.
 */

// ================================================================
// Constants
// ================================================================

const MONTHS: Record<string, string> =
{
    "January": "01",
    "February": "02",
    "March": "03",
    "April": "04",
    "May": "05",
    "June": "06",
    "July": "07",
    "August": "08",
    "September": "09",
    "October": "10",
    "November": "11",
    "December": "12"
};

// ================================================================
// Text helpers
// ================================================================

function parseDate(dateString: string): string
{
    // "June 4, 2026" -> "2026-06-04"
    const parts = dateString.trim().split(" ");

    if (parts.length !== 3)
    {
        console.log(`Warning: could not parse date "${dateString}"`);
        return "";
    }

    const month = MONTHS[parts[0]] ?? "01";
    const day = parts[1].replace(",", "").padStart(2, "0");
    const year = parts[2];

    return `${year}-${month}-${day}`;
}

function slugify(title: string): string
{
    let slug = title.toLowerCase();
    slug = slug.replace(/[^a-z0-9]+/g, "-");
    slug = slug.replace(/^-+|-+$/g, "");
    return slug;
}

// ================================================================
// Metadata extraction
// ================================================================

interface ArticleMetadata
{
    title: string;
    date: string;
    community: string;
    sourceUrl: string;
}

function extractMetadata(lines: string[]): ArticleMetadata
{
    // line 0: # Title
    const title = lines[0].replace(/^#\s*/, "").trim();

    // line 2: **Community:** r/SubName · ... · **Date:** Month Day, Year
    const metadataLine = lines[2];

    const communityMatch = metadataLine.match(/\*\*Community:\*\*\s*(r\/\S+)/);
    const community = communityMatch ? communityMatch[1] : "";

    const dateMatch = metadataLine.match(/\*\*Date:\*\*\s*(.+?)$/);
    const dateString = dateMatch ? dateMatch[1] : "";
    const date = parseDate(dateString);

    // line 4: **Source:** https://...
    const sourceLine = lines[4];
    const sourceMatch = sourceLine.match(/\*\*Source:\*\*\s*(.+?)$/);
    const sourceUrl = sourceMatch ? sourceMatch[1].trim() : "";

    return { title, date, community, sourceUrl };
}

// ================================================================
// Content processing
// ================================================================

function stripHeader(lines: string[]): string[]
{
    // remove first 7 lines (title, blank, metadata, blank, source, blank, ---)
    return lines.slice(7);
}

function stripComments(lines: string[]): string[]
{
    const commentIndex = lines.findIndex((line) => line.trim().startsWith("## Comments"));

    if (commentIndex === -1)
    {
        return lines;
    }

    // also strip trailing blank lines and line divider before the comments section
    let endIndex = commentIndex - 2;

    while (endIndex > 0 && lines[endIndex - 1].trim() === "")
    {
        endIndex--;
    }

    return lines.slice(0, endIndex);
}

function demoteHeadings(lines: string[]): string[]
{
    const result: string[] = [];

    for (const line of lines)
    {
        if (line.startsWith("#"))
        {
            result.push("#" + line);
        }
        else
        {
            result.push(line);
        }
    }

    return result;
}

function replaceImageUrls(content: string, assetsPath: string, inlineImages: InlineImage[]): string
{
    if (inlineImages.length === 0)
    {
        return content;
    }

    let imageIndex = 0;
    const redditImagePattern = /(\[([^\]]*)\]\()?(https:\/\/preview\.redd\.it\/[^\s)]+\.(png|jpg|jpeg|webp)[^\s)]*)\)?/g;

    const result = content.replace(redditImagePattern, (match, linkPrefix, linkText) =>
    {
        if (imageIndex >= inlineImages.length)
        {
            return match;
        }

        const image = inlineImages[imageIndex];
        const localPath = `${assetsPath}/img${image.number}${image.extension}`;
        imageIndex++;

        if (linkPrefix)
        {
            return `![${linkText}](${localPath})`;
        }
        else
        {
            return `![](${localPath})`;
        }
    });

    return result;
}

function processContent(lines: string[], assetsPath: string, inlineImages: InlineImage[]): string
{
    let processedLines = stripHeader(lines);
    processedLines = stripComments(processedLines);
    processedLines = demoteHeadings(processedLines);

    let content = processedLines.join("\n").trim() + "\n";
    content = replaceImageUrls(content, assetsPath, inlineImages);

    return content;
}

// ================================================================
// Image handling
// ================================================================

interface InlineImage
{
    sourcePath: string;
    number: string;
    extension: string;
}

function findCoverImage(sourceFolder: string, baseName: string): string | null
{
    const extensions = [".jpeg", ".jpg", ".png", ".webp"];

    for (const ext of extensions)
    {
        const coverPath = path.join(sourceFolder, baseName + ext);

        if (fs.existsSync(coverPath))
        {
            return coverPath;
        }
    }

    return null;
}

function findInlineImages(sourceFolder: string, baseName: string): InlineImage[]
{
    const images: InlineImage[] = [];
    const files = fs.readdirSync(sourceFolder);

    for (const file of files)
    {
        const prefix = baseName + " - img";

        if (!file.startsWith(prefix))
        {
            continue;
        }

        const remainder = file.slice(prefix.length);
        const extension = path.extname(remainder);
        const number = remainder.replace(extension, "");
        const sourcePath = path.join(sourceFolder, file);

        images.push({ sourcePath, number, extension });
    }

    images.sort((a, b) => parseInt(a.number) - parseInt(b.number));
    return images;
}

function copyCoverImage(coverPath: string, assetsFolder: string): string
{
    const extension = path.extname(coverPath);
    const destination = path.join(assetsFolder, "cover" + extension);
    fs.copyFileSync(coverPath, destination);
    return extension;
}

function copyInlineImages(inlineImages: InlineImage[], assetsFolder: string): void
{
    for (const image of inlineImages)
    {
        const destination = path.join(assetsFolder, "img" + image.number + image.extension);
        fs.copyFileSync(image.sourcePath, destination);
    }
}

// ================================================================
// Output writing
// ================================================================

function writeMetadata(pageFolder: string, metadata: ArticleMetadata, assetsPath: string, coverExtension: string): void
{
    const hasCover = coverExtension !== "";

    const metadataJson =
    {
        template: hasCover ? "article-cover" : "article",
        date: metadata.date,
        author: "No;Hurry",
        title: metadata.title,
        source: metadata.sourceUrl,
        community: metadata.community,
        cover:
        {
            index: hasCover ? `${assetsPath}/cover${coverExtension}` : "",
            banner: hasCover ? `${assetsPath}/cover${coverExtension}` : ""
        }
    };

    const filepath = path.join(pageFolder, "metadata.json");
    const text = JSON.stringify(metadataJson, null, 4) + "\n";
    fs.writeFileSync(filepath, text, "utf-8");
}

function writeContent(pageFolder: string, content: string): void
{
    const filepath = path.join(pageFolder, "content.md");
    fs.writeFileSync(filepath, content, "utf-8");
}

// ================================================================
// Article conversion
// ================================================================

function convertArticle(sourceFolder: string, mdFilename: string, pagesFolder: string, prefix: string): void
{
    const baseName = mdFilename.replace(".md", "");
    const rawContent = fs.readFileSync(path.join(sourceFolder, mdFilename), "utf-8");
    const lines = rawContent.split("\n").map((line) => line.replace("\r", ""));

    // extract metadata and compute the page name once
    const metadata = extractMetadata(lines);
    const pageName = prefix + slugify(metadata.title);

    // all paths derived from the single page name
    const pageFolder = path.join(pagesFolder, pageName);
    const assetsFolder = path.join(pageFolder, "assets");
    const assetsPath = `assets/pages/${pageName}`;

    // create output directories
    fs.mkdirSync(assetsFolder, { recursive: true });

    // find and copy images
    const coverPath = findCoverImage(sourceFolder, baseName);
    const coverExtension = coverPath ? copyCoverImage(coverPath, assetsFolder) : "";

    const inlineImages = findInlineImages(sourceFolder, baseName);
    copyInlineImages(inlineImages, assetsFolder);

    // process content (strip header, strip comments, demote headings, replace image urls)
    const content = processContent(lines, assetsPath, inlineImages);

    // write output files
    writeMetadata(pageFolder, metadata, assetsPath, coverExtension);
    writeContent(pageFolder, content);

    // log
    const coverStatus = coverExtension !== "" ? "cover" : "gradient";
    const inlineStatus = inlineImages.length > 0 ? `, ${inlineImages.length} inline` : "";
    console.log(`  ${pageName}/ (${coverStatus}${inlineStatus})`);
}

// ================================================================
// Main
// ================================================================

function main(): void
{
    const sourceFolder = "../.old/content/reddit";
    const pagesFolder = "../content/pages";
    const prefix = "reddit-";

    if (!fs.existsSync(sourceFolder))
    {
        console.error(`Source folder not found: ${sourceFolder}`);
        console.error("Run this script from the webgen directory.");
        process.exit(1);
    }

    const files = fs.readdirSync(sourceFolder);
    const mdFiles = files.filter((file) => file.endsWith(".md")).sort();

    console.log(`Converting ${mdFiles.length} articles...`);
    console.log("");

    for (const mdFile of mdFiles)
    {
        convertArticle(sourceFolder, mdFile, pagesFolder, prefix);
    }

    console.log("");
    console.log(`Done! ${mdFiles.length} articles converted.`);
}

main();
