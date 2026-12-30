import { FileSystem } from "./FileSystem.ts";
import { MarkdownParser } from "./MarkdownParser.ts";
import { MarkdownStripper } from "./MarkdownStripper.ts";
import { Slugger } from "./Slugger.ts";
import { TocGenerator } from "./generators/TocGenerator.ts";
import { IndexCardsGenerator } from "./generators/IndexCardsGenerator.ts";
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

// ================================================================
// Configuration
// ================================================================

const rootUrl = "https://innohurrytocode.github.io/";
const contentPath = "../content";
const outDirectory = "../dist/";

// ================================================================
// Build dependencies
// ================================================================

const fileSystem = new FileSystem();
const markdownParser = new MarkdownParser(rootUrl);
const markdownStripper = new MarkdownStripper();
const slugger = new Slugger();
const tocGenerator = new TocGenerator(slugger);
const indexCardsGenerator = new IndexCardsGenerator(fileSystem, slugger, markdownStripper, contentPath);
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
    new TocInjector(fileSystem, tocGenerator, indexCardsGenerator, contentPath),
    new ContentInjector(fileSystem, markdownParser, contentPath),
    new IndexCardsInjector(indexCardsGenerator),
    new CommentsInjector(rootUrl)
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
