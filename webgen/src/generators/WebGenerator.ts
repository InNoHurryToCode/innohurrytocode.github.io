import { FileSystem } from "../FileSystem.ts";
import { PageGenerator } from "./PageGenerator.ts";

export class WebGenerator
{
    _fileSystem: FileSystem;
    _pageGenerator: PageGenerator;
    _contentPath: string;
    _outDirectory: string;

    constructor(fileSystem: FileSystem, pageGenerator: PageGenerator, contentPath: string, outDirectory: string)
    {
        this._fileSystem = fileSystem;
        this._pageGenerator = pageGenerator;
        this._contentPath = contentPath;
        this._outDirectory = outDirectory;
    }

    removeOldOut(): void
    {
        if (this._fileSystem.exists(this._outDirectory))
        {
            this._fileSystem.remove(this._outDirectory);
        }
    }

    copyAllAssets(): void
    {
        const source = this._fileSystem.joinPath(this._contentPath, "assets");
        const destination = this._fileSystem.joinPath(this._outDirectory, "assets");
        this._fileSystem.copy(source, destination);
    }

    copyPageAssets(): void
    {
        const pagesDirectory = this._fileSystem.joinPath(this._contentPath, "pages");
        const pages = this._fileSystem.getDirectories(pagesDirectory);

        for (const page of pages)
        {
            const assetsSource = this._fileSystem.joinPath(pagesDirectory, page, "assets");

            if (!this._fileSystem.exists(assetsSource))
            {
                continue;
            }

            const assetsDestination = this._fileSystem.joinPath(this._outDirectory, "assets", "pages", page);
            console.log(`Copying page assets: ${page}`);
            this._fileSystem.copy(assetsSource, assetsDestination);
        }
    }

    generatePage(page: string): void
    {
        const html = this._pageGenerator.generateHtml(page);
        const fileName = `${page}.html`;
        const filePath = this._fileSystem.joinPath(this._outDirectory, fileName);
        this._fileSystem.writeFile(filePath, html);
    }

    generateAllPages(): void
    {
        const pagesDirectory = this._fileSystem.joinPath(this._contentPath, "pages");
        const pages = this._fileSystem.getDirectories(pagesDirectory);

        for (const page of pages)
        {
            console.log(`Generating page: ${page}`);
            this.generatePage(page);
        }
    }
}
