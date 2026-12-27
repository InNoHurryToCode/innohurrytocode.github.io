import * as fs from "fs";
import * as path from "path";
import * as process from "process";

export class VFS
{
    _cwd: string;

    constructor()
    {
        this._cwd = process.cwd();
    };

    combinePath(a: string, b: string): string
    {
        const combined = path.join(a, b);
        return combined;
    }

    exists(filepath: string): boolean
    {
        const target = this.combinePath(this._cwd, filepath);
        const exists = fs.existsSync(target);
        return exists;
    }

    getDirectory(filepath: string): string
    {
        const directory = path.dirname(filepath);
        return directory;
    }

    getDirectories(dirpath: string): string[]
    {
        const callback = (file: string) => {
            const filepath = `${dirpath}/${file}`;
            return fs.statSync(filepath).isDirectory();
        };
        const directoryContents = fs.readdirSync(dirpath);
        const directories = directoryContents.filter(callback);
        return directories;
    }

    copy(source: string, destination: string): void
    {
        const targetDir = this.getDirectory(destination);

        if (!this.exists(targetDir))
        {
            this.createDirectory(targetDir);
        }

        fs.cpSync(source, destination, {recursive: true});
    }

    createDirectory(filepath: string): void
    {
        fs.mkdirSync(filepath);
    }

    readFile(filepath: string): string
    {
        const target = this.combinePath(this._cwd, filepath);
        const file = fs.readFileSync(target, "utf-8");
        return file;
    }

    writeFile(filepath: string, text: string): void
    {
        const target = this.combinePath(this._cwd, filepath);
        const targetDir = this.getDirectory(filepath);

        if (!this.exists(targetDir))
        {
            this.createDirectory(targetDir);
        }

        fs.writeFileSync(target, text, "utf-8");
    }

    remove(filepath: string): void
    {
        fs.rmSync(filepath, { recursive: true, force: true });
    }
}
