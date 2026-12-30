import { FileSystem } from "./FileSystem.ts";

export class NodePackage
{
    _fileSystem: FileSystem;
    author: string;
    name: string;
    version: string;

    constructor(fileSystem: FileSystem)
    {
        this._fileSystem = fileSystem;

        const text = this._fileSystem.readFile("package.json");
        const json = JSON.parse(text);

        this.author = json.author;
        this.name = json.name;
        this.version = json.version;
    }
}
