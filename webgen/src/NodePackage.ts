import { VFS } from "./VFS.ts";

export class NodePackage
{
    _vfs: VFS;
    author: string;
    name: string;
    version: string;

    constructor()
    {
        this._vfs = new VFS();
        this.author = "";
        this.name = "";
        this.version = "";
    }

    init(): void
    {
        const path = "package.json";
        const text = this._vfs.readFile(path);
        const json = JSON.parse(text);

        this.author = json.author;
        this.name = json.name;
        this.version = json.version;
    }
}
