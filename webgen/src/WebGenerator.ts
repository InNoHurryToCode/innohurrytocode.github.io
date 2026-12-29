import { PageGenerator } from "./PageGenerator.ts";
import { VFS } from "./VFS.ts";

export class WebGenerator
{
    _vfs: VFS;
    _pageGenerator: PageGenerator;
    _outDirectory: string;

    constructor(rootUrl: string, outDirectory: string)
    {
        this._vfs = new VFS();
        this._pageGenerator = new PageGenerator(rootUrl);
        this._outDirectory = outDirectory;
    };

    init(): void
    {
        this._pageGenerator.init();
    }

    removeOldOut(): void
    {
        if (this._vfs.exists(this._outDirectory))
        {
            this._vfs.remove(this._outDirectory);
        }
    }

    copyAllAssets(): void
    {
        const source = "../content/assets";
        const destination = this._vfs.combinePath(this._outDirectory, "assets/");
        this._vfs.copy(source, destination);
    }

    generatePage(page: string): void
    {
        const html = this._pageGenerator.generateHtml(page);
        const filename = `${page}.html`;
        const filepath = this._vfs.combinePath(this._outDirectory, filename);
        this._vfs.writeFile(filepath, html);
    }

    generateAllPages(): void
    {
        const pages = this._vfs.getDirectories("../content/pages/");

        for (const page of pages)
        {
            console.log(`Generating page: ${page}`);
            this.generatePage(page);
        }
    }
}
