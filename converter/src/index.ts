import { FileSystem } from "../../shared/src/FileSystem.ts";
import { DateParser } from "./DateParser.ts";
import { Slugifier } from "./Slugifier.ts";
import { MetadataExtractor } from "./MetadataExtractor.ts";
import { ContentProcessor } from "./ContentProcessor.ts";
import { CommentExtractor } from "./CommentExtractor.ts";
import { CommentParser } from "./CommentParser.ts";
import { ImageHandler } from "./ImageHandler.ts";
import { OutputWriter } from "./OutputWriter.ts";
import { RedditPostConverter } from "./RedditPostConverter.ts";

// ================================================================
// Configuration
// ================================================================

const sourceFolder = "../.old/content/reddit";
const pagesFolder = "../content/pages";
const prefix = "reddit-";

// ================================================================
// Build dependencies
// ================================================================

const fileSystem = new FileSystem();
const dateParser = new DateParser();
const slugifier = new Slugifier();
const metadataExtractor = new MetadataExtractor(dateParser);
const contentProcessor = new ContentProcessor();
const commentExtractor = new CommentExtractor();
const commentParser = new CommentParser();
const imageHandler = new ImageHandler(fileSystem);
const outputWriter = new OutputWriter(fileSystem);

// ================================================================
// Run
// ================================================================

const converter = new RedditPostConverter(
    fileSystem,
    slugifier,
    metadataExtractor,
    contentProcessor,
    commentExtractor,
    commentParser,
    imageHandler,
    outputWriter
);

converter.convertAll(sourceFolder, pagesFolder, prefix);
