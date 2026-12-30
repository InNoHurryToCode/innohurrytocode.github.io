import * as fs from "fs";
import * as path from "path";

export class FileSystem
{
    constructor()
    {
    }

    joinPath(a: string, b: string): string
    {
        const joined = path.join(a, b);
        return joined;
    }

    getDirectory(filepath: string): string
    {
        const directory = path.dirname(filepath);
        return directory;
    }

    getExtension(filepath: string): string
    {
        const extension = path.extname(filepath);
        return extension;
    }

    exists(filepath: string): boolean
    {
        const exists = fs.existsSync(filepath);
        return exists;
    }

    getDirectories(dirpath: string): string[]
    {
        const entries = fs.readdirSync(dirpath);
        const directories: string[] = [];

        for (const entry of entries)
        {
            const filepath = path.join(dirpath, entry);
            const isDirectory = fs.statSync(filepath).isDirectory();

            if (isDirectory)
            {
                directories.push(entry);
            }
        }

        return directories;
    }

    copy(source: string, destination: string): void
    {
        const targetDir = this.getDirectory(destination);

        if (!this.exists(targetDir))
        {
            this.createDirectory(targetDir);
        }

        fs.cpSync(source, destination, { recursive: true });
    }

    createDirectory(filepath: string): void
    {
        fs.mkdirSync(filepath);
    }

    readFile(filepath: string): string
    {
        const content = fs.readFileSync(filepath, "utf-8");
        return content;
    }

    writeFile(filepath: string, text: string): void
    {
        const targetDir = this.getDirectory(filepath);

        if (!this.exists(targetDir))
        {
            this.createDirectory(targetDir);
        }

        fs.writeFileSync(filepath, text, "utf-8");
    }

    remove(filepath: string): void
    {
        fs.rmSync(filepath, { recursive: true, force: true });
    }
}
