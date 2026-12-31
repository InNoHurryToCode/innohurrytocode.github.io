import { FileSystem } from "../../shared/src/FileSystem.ts";
import { CommentExtractor } from "./CommentExtractor.ts";
import { CommentParser } from "./CommentParser.ts";
import { ContentProcessor } from "./ContentProcessor.ts";
import { ImageHandler } from "./ImageHandler.ts";
import { MetadataExtractor } from "./MetadataExtractor.ts";
import { OutputWriter } from "./OutputWriter.ts";
import { Slugifier } from "./Slugifier.ts";

// ================================================================
// RedditPostConverter
// ================================================================

export class RedditPostConverter
{
    _fileSystem: FileSystem;
    _slugifier: Slugifier;
    _metadataExtractor: MetadataExtractor;
    _contentProcessor: ContentProcessor;
    _commentExtractor: CommentExtractor;
    _commentParser: CommentParser;
    _imageHandler: ImageHandler;
    _outputWriter: OutputWriter;

    constructor(
        fileSystem: FileSystem,
        slugifier: Slugifier,
        metadataExtractor: MetadataExtractor,
        contentProcessor: ContentProcessor,
        commentExtractor: CommentExtractor,
        commentParser: CommentParser,
        imageHandler: ImageHandler,
        outputWriter: OutputWriter
    )
    {
        this._fileSystem = fileSystem;
        this._slugifier = slugifier;
        this._metadataExtractor = metadataExtractor;
        this._contentProcessor = contentProcessor;
        this._commentExtractor = commentExtractor;
        this._commentParser = commentParser;
        this._imageHandler = imageHandler;
        this._outputWriter = outputWriter;
    }

    readLines(sourceFolder: string, markdownFilename: string): string[]
    {
        const filePath = this._fileSystem.joinPath(sourceFolder, markdownFilename);
        const rawContent = this._fileSystem.readFile(filePath);

        // handle Windows \r line endings
        const lines: string[] = [];
        const rawLines = rawContent.split("\n");

        for (const rawLine of rawLines)
        {
            const cleanLine = rawLine.replace("\r", "");
            lines.push(cleanLine);
        }

        return lines;
    }

    convertPost(sourceFolder: string, markdownFilename: string, pagesFolder: string, prefix: string): void
    {
        const baseName = markdownFilename.replace(".md", "");
        const lines = this.readLines(sourceFolder, markdownFilename);

        // extract metadata and compute the page name once
        const metadata = this._metadataExtractor.extract(lines);
        const pageName = prefix + this._slugifier.slugify(metadata.title);

        // all paths derived from the single page name
        const pageFolder = this._fileSystem.joinPath(pagesFolder, pageName);
        const assetsFolder = this._fileSystem.joinPath(pageFolder, "assets");
        const assetsPath = `assets/pages/${pageName}`;

        // create output directories
        this._fileSystem.createDirectoryRecursive(assetsFolder);

        // find and copy images
        const coverPath = this._imageHandler.findCoverImage(sourceFolder, baseName);
        const coverExtension = coverPath ? this._imageHandler.copyCoverImage(coverPath, assetsFolder) : "";

        const inlineImages = this._imageHandler.findInlineImages(sourceFolder, baseName);
        this._imageHandler.copyInlineImages(inlineImages, assetsFolder);

        // extract and parse comments
        const commentLines = this._commentExtractor.extract(lines);
        const comments = this._commentParser.parse(commentLines);
        const hasComments = comments.length > 0;

        // process content (strip header, strip comments, demote headings, replace image urls)
        const content = this._contentProcessor.process(lines, assetsPath, inlineImages);

        // write output files
        this._outputWriter.writeMetadata(pageFolder, metadata, assetsPath, coverExtension);
        this._outputWriter.writeContent(pageFolder, content, hasComments);

        if (hasComments)
        {
            this._outputWriter.writeComments(pageFolder, comments);
        }

        // log
        const coverStatus = coverExtension !== "" ? "cover" : "gradient";
        const inlineStatus = inlineImages.length > 0 ? `, ${inlineImages.length} inline` : "";
        const commentStatus = hasComments ? `, ${comments.length} comments` : "";
        console.log(`  ${pageName}/ (${coverStatus}${inlineStatus}${commentStatus})`);
    }

    convertAll(sourceFolder: string, pagesFolder: string, prefix: string): void
    {
        if (!this._fileSystem.exists(sourceFolder))
        {
            console.error(`Source folder not found: ${sourceFolder}`);
            console.error("Run this script from the converter directory.");
            process.exit(1);
        }

        const allFiles = this._fileSystem.getFiles(sourceFolder);
        const markdownFiles: string[] = [];

        for (const file of allFiles)
        {
            if (file.endsWith(".md"))
            {
                markdownFiles.push(file);
            }
        }

        markdownFiles.sort();

        console.log(`Converting ${markdownFiles.length} posts...`);
        console.log("");

        for (const markdownFile of markdownFiles)
        {
            this.convertPost(sourceFolder, markdownFile, pagesFolder, prefix);
        }

        console.log("");
        console.log(`Done! ${markdownFiles.length} posts converted.`);
    }
}
