import { FileSystem } from "./FileSystem.ts";
import { MarkdownParser } from "./MarkdownParser.ts";
import { TocGenerator } from "./TocGenerator.ts";
import { ArticlesGenerator } from "./ArticlesGenerator.ts";
import { NodePackage } from "./NodePackage.ts";
import { PageGenerator } from "./PageGenerator.ts";
import { WebGenerator } from "./WebGenerator.ts";
import {
    RootUrlInjector,
    GeneratorInjector,
    MetadataFieldInjector,
    CoverBannerInjector,
    TocInjector,
    ContentInjector,
    ArticlesInjector,
    CommentsInjector
} from "./ContentInjectors.ts";

// ================================================================
// Configuration
// ================================================================

const rootUrl = "https://innohurrytocode.github.io/";
const outDirectory = "../dist/";

// ================================================================
// Build dependencies
// ================================================================

const fileSystem = new FileSystem();
const markdownParser = new MarkdownParser(rootUrl);
const tocGenerator = new TocGenerator();
const articlesGenerator = new ArticlesGenerator(fileSystem);
const nodePackage = new NodePackage(fileSystem);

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
    new CoverBannerInjector(),
    new TocInjector(fileSystem, tocGenerator, articlesGenerator),
    new ContentInjector(fileSystem, markdownParser),
    new ArticlesInjector(articlesGenerator),
    new CommentsInjector(rootUrl)
];

// ================================================================
// Build and run
// ================================================================

const pageGenerator = new PageGenerator(fileSystem, injectors);
const webGenerator = new WebGenerator(fileSystem, pageGenerator, outDirectory);

webGenerator.removeOldOut();
webGenerator.copyAllAssets();
webGenerator.copyPageAssets();
webGenerator.generateAllPages();
