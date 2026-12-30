import * as fs from "fs";
import * as path from "path";

/*
 * ArticleConverter
 * Converts Reddit thread markdown files into webgen page format.
 *
 * Usage: npx tsx ArticleConverter.ts [--force]
 * Run from the webgen directory.
 *
 * --force: overwrite existing pages
 */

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

    // replace special characters with hyphens
    slug = slug.replace(/[^a-z0-9]+/g, "-");

    // trim leading/trailing hyphens
    slug = slug.replace(/^-+|-+$/g, "");

    return slug;
}

function extractMetadata(lines: string[]): { title: string; date: string; community: string; sourceUrl: string }
{
    // line 0: # Title
    const title = lines[0].replace(/^#\s*/, "").trim();

    // line 2: **Community:** r/SubName · **Posted by:** u/Name · **Score:** N upvotes · **Date:** Month Day, Year
    const metadataLine = lines[2];

    // extract community
    const communityMatch = metadataLine.match(/\*\*Community:\*\*\s*(r\/\S+)/);
    const community = communityMatch ? communityMatch[1] : "";

    // extract date
    const dateMatch = metadataLine.match(/\*\*Date:\*\*\s*(.+?)$/);
    const dateString = dateMatch ? dateMatch[1] : "";
    const date = parseDate(dateString);

    // line 4: **Source:** https://...
    const sourceLine = lines[4];
    const sourceMatch = sourceLine.match(/\*\*Source:\*\*\s*(.+?)$/);
    const sourceUrl = sourceMatch ? sourceMatch[1].trim() : "";

    return { title, date, community, sourceUrl };
}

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

    // also strip any trailing blank lines before the comments section
    let endIndex = commentIndex;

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

function findInlineImages(sourceFolder: string, baseName: string): { sourcePath: string; number: string; extension: string }[]
{
    const images: { sourcePath: string; number: string; extension: string }[] = [];
    const files = fs.readdirSync(sourceFolder);

    for (const file of files)
    {
        // match pattern: "Article Name - imgN.ext"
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

    // sort by number
    images.sort((a, b) => parseInt(a.number) - parseInt(b.number));

    return images;
}

function convertArticle(sourceFolder: string, mdFilename: string, pagesFolder: string, forceOverwrite: boolean): void
{
    const mdPath = path.join(sourceFolder, mdFilename);
    const baseName = mdFilename.replace(".md", "");
    const content = fs.readFileSync(mdPath, "utf-8");
    const lines = content.split("\n");

    // extract metadata from header
    const metadata = extractMetadata(lines);
    const slug = slugify(metadata.title);
    const pageFolder = path.join(pagesFolder, slug);

    // check if page already exists
    if (fs.existsSync(pageFolder) && !forceOverwrite)
    {
        console.log(`Skipping "${metadata.title}" (already exists, use --force to overwrite)`);
        return;
    }

    // process content
    let processedLines = stripHeader(lines);
    processedLines = stripComments(processedLines);
    processedLines = demoteHeadings(processedLines);

    const processedContent = processedLines.join("\n").trim() + "\n";

    // create page folder and assets subfolder
    const assetsFolder = path.join(pageFolder, "assets");
    fs.mkdirSync(assetsFolder, { recursive: true });

    // handle cover image
    const coverImagePath = findCoverImage(sourceFolder, baseName);
    let coverExtension = "";

    if (coverImagePath)
    {
        coverExtension = path.extname(coverImagePath);
        const coverDestination = path.join(assetsFolder, "cover" + coverExtension);
        fs.copyFileSync(coverImagePath, coverDestination);
    }

    // handle inline images
    const inlineImages = findInlineImages(sourceFolder, baseName);

    for (const image of inlineImages)
    {
        const destination = path.join(assetsFolder, "img" + image.number + image.extension);
        fs.copyFileSync(image.sourcePath, destination);
    }

    // build cover metadata
    const coverIndex = coverExtension !== ""
        ? `assets/pages/${slug}/cover${coverExtension}`
        : "";

    const coverBanner = coverExtension !== ""
        ? `assets/pages/${slug}/cover${coverExtension}`
        : "";

    // write metadata.json
    const metadataJson =
    {
        template: "article",
        date: metadata.date,
        author: "No;Hurry",
        title: metadata.title,
        source: metadata.sourceUrl,
        community: metadata.community,
        cover:
        {
            index: coverIndex,
            banner: coverBanner
        }
    };

    const metadataPath = path.join(pageFolder, "metadata.json");
    const metadataText = JSON.stringify(metadataJson, null, 4) + "\n";
    fs.writeFileSync(metadataPath, metadataText, "utf-8");

    // write content.md
    const contentPath = path.join(pageFolder, "content.md");
    fs.writeFileSync(contentPath, processedContent, "utf-8");

    // log result
    const coverStatus = coverExtension !== "" ? "cover" : "gradient";
    const inlineStatus = inlineImages.length > 0 ? `, ${inlineImages.length} inline images` : "";
    console.log(`Converted: "${metadata.title}" -> ${slug}/ (${coverStatus}${inlineStatus})`);
}

function main(): void
{
    const forceOverwrite = process.argv.includes("--force");
    const sourceFolder = "../content/todo/reddit threads";
    const pagesFolder = "../content/pages";

    // verify source folder exists
    if (!fs.existsSync(sourceFolder))
    {
        console.error(`Source folder not found: ${sourceFolder}`);
        console.error("Run this script from the webgen directory.");
        process.exit(1);
    }

    // find all markdown files
    const files = fs.readdirSync(sourceFolder);
    const mdFiles = files.filter((file) => file.endsWith(".md")).sort();

    console.log(`Found ${mdFiles.length} articles to convert`);
    console.log(`Force overwrite: ${forceOverwrite}`);
    console.log("");

    // convert each article
    let converted = 0;
    let skipped = 0;

    for (const mdFile of mdFiles)
    {
        const slug = slugify(mdFile.replace(".md", ""));
        const pageFolder = path.join(pagesFolder, slug);

        if (fs.existsSync(pageFolder) && !forceOverwrite)
        {
            console.log(`Skipping "${mdFile}" (already exists)`);
            skipped++;
            continue;
        }

        convertArticle(sourceFolder, mdFile, pagesFolder, forceOverwrite);
        converted++;
    }

    console.log("");
    console.log(`Done! Converted: ${converted}, Skipped: ${skipped}`);
}

main();