import * as fs from "fs";
import * as path from "path";

export class FileSystem
{
    constructor()
    {
    }

    joinPath(...parts: string[]): string
    {
        const joined = path.join(...parts);
        return joined;
    }

    getDirectory(filePath: string): string
    {
        const directory = path.dirname(filePath);
        return directory;
    }

    getExtension(filePath: string): string
    {
        const extension = path.extname(filePath);
        return extension;
    }

    exists(filePath: string): boolean
    {
        const result = fs.existsSync(filePath);
        return result;
    }

    getDirectories(directoryPath: string): string[]
    {
        const entries = fs.readdirSync(directoryPath);
        const directories: string[] = [];

        for (const entry of entries)
        {
            const entryPath = path.join(directoryPath, entry);
            const isDirectory = fs.statSync(entryPath).isDirectory();

            if (isDirectory)
            {
                directories.push(entry);
            }
        }

        return directories;
    }

    getFiles(directoryPath: string): string[]
    {
        const entries = fs.readdirSync(directoryPath);
        const files: string[] = [];

        for (const entry of entries)
        {
            const entryPath = path.join(directoryPath, entry);
            const isFile = fs.statSync(entryPath).isFile();

            if (isFile)
            {
                files.push(entry);
            }
        }

        return files;
    }

    copy(source: string, destination: string): void
    {
        const targetDirectory = this.getDirectory(destination);

        if (!this.exists(targetDirectory))
        {
            this.createDirectoryRecursive(targetDirectory);
        }

        fs.cpSync(source, destination, { recursive: true });
    }

    copyFile(source: string, destination: string): void
    {
        fs.copyFileSync(source, destination);
    }

    createDirectory(directoryPath: string): void
    {
        fs.mkdirSync(directoryPath);
    }

    createDirectoryRecursive(directoryPath: string): void
    {
        fs.mkdirSync(directoryPath, { recursive: true });
    }

    readFile(filePath: string): string
    {
        const content = fs.readFileSync(filePath, "utf-8");
        return content;
    }

    writeFile(filePath: string, text: string): void
    {
        const targetDirectory = this.getDirectory(filePath);

        if (!this.exists(targetDirectory))
        {
            this.createDirectoryRecursive(targetDirectory);
        }

        fs.writeFileSync(filePath, text, "utf-8");
    }

    remove(targetPath: string): void
    {
        fs.rmSync(targetPath, { recursive: true, force: true });
    }
}
