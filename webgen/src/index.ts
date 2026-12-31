import { ComponentLoader } from "./ComponentLoader.ts";
import { FileSystem } from "./FileSystem.ts";
import { MarkdownParser } from "./MarkdownParser.ts";
import { MarkdownStripper } from "./MarkdownStripper.ts";
import { Slugger } from "./Slugger.ts";
import { TocGenerator } from "./generators/TocGenerator.ts";
import { IndexCardsGenerator } from "./generators/IndexCardsGenerator.ts";
import { RedditCommentParser } from "./generators/RedditCommentParser.ts";
import { RedditCommentsGenerator } from "./generators/RedditCommentsGenerator.ts";
import { NodePackage } from "./NodePackage.ts";
import { PageGenerator } from "./generators/PageGenerator.ts";
import { WebGenerator } from "./generators/WebGenerator.ts";
import { RootUrlInjector } from "./injectors/RootUrlInjector.ts";
import { GeneratorInjector } from "./injectors/GeneratorInjector.ts";
import { MetadataFieldInjector } from "./injectors/MetadataFieldInjector.ts";
import { CoverBannerInjector } from "./injectors/CoverBannerInjector.ts";
import { TocInjector } from "./injectors/TocInjector.ts";
import { ContentInjector } from "./injectors/ContentInjector.ts";
import { IndexCardsInjector } from "./injectors/IndexCardsInjector.ts";
import { CommentsInjector } from "./injectors/CommentsInjector.ts";
import { RedditCommentsInjector } from "./injectors/RedditCommentsInjector.ts";

// ================================================================
// Configuration
// ================================================================

const rootUrl = "https://innohurrytocode.github.io/";
const contentPath = "../content";
const redditSourceFolder = "../.old/content/reddit";
const outDirectory = "../dist/";

// ================================================================
// Build dependencies
// ================================================================

const fileSystem = new FileSystem();
const markdownParser = new MarkdownParser(rootUrl);
const markdownStripper = new MarkdownStripper();
const slugger = new Slugger();
const tocGenerator = new TocGenerator(slugger);
const componentLoader = new ComponentLoader(fileSystem, contentPath);
const redditCommentParser = new RedditCommentParser();
const redditCommentsGenerator = new RedditCommentsGenerator(componentLoader, redditCommentParser);
const nodePackage = new NodePackage(fileSystem);

// articles: exclude reddit- pages
const articlesCardsGenerator = new IndexCardsGenerator(
    fileSystem, slugger, markdownStripper, componentLoader, contentPath,
    (pageName: string) => !pageName.startsWith("reddit-")
);

// archive: only reddit- pages
const archiveCardsGenerator = new IndexCardsGenerator(
    fileSystem, slugger, markdownStripper, componentLoader, contentPath,
    (pageName: string) => pageName.startsWith("reddit-")
);

// ================================================================
// Build injectors
// ================================================================

const injectors = [
    new RootUrlInjector(rootUrl),
    new GeneratorInjector(nodePackage),
    new MetadataFieldInjector("title", "title"),
    new MetadataFieldInjector("date", "date"),
    new MetadataFieldInjector("author", "author"),
    new MetadataFieldInjector("description", "description"),
    new MetadataFieldInjector("community", "community"),
    new MetadataFieldInjector("source", "source"),
    new CoverBannerInjector(),
    new TocInjector(fileSystem, tocGenerator, articlesCardsGenerator, archiveCardsGenerator, contentPath),
    new ContentInjector(fileSystem, markdownParser, contentPath),
    new IndexCardsInjector(articlesCardsGenerator, "articles"),
    new IndexCardsInjector(archiveCardsGenerator, "archive"),
    new CommentsInjector(rootUrl, componentLoader),
    new RedditCommentsInjector(fileSystem, redditCommentsGenerator, redditSourceFolder)
];

// ================================================================
// Build and run
// ================================================================

const pageGenerator = new PageGenerator(fileSystem, injectors, contentPath);
const webGenerator = new WebGenerator(fileSystem, pageGenerator, contentPath, outDirectory);

webGenerator.removeOldOut();
webGenerator.copyAllAssets();
webGenerator.copyPageAssets();
webGenerator.generateAllPages();
