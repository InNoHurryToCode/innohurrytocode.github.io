import { FileSystem } from "../../shared/src/FileSystem.ts";
import { ArticleMetadata } from "./ArticleMetadata.ts";

// ================================================================
// OutputWriter
// ================================================================

export class OutputWriter
{
    _fileSystem: FileSystem;

    constructor(fileSystem: FileSystem)
    {
        this._fileSystem = fileSystem;
    }

    writeMetadata(pageFolder: string, metadata: ArticleMetadata, assetsPath: string, coverExtension: string, sourceFile: string): void
    {
        const hasCover = coverExtension !== "";

        const metadataJson =
        {
            template: "reddit",
            date: metadata.date,
            author: "No;Hurry",
            title: metadata.title,
            source: metadata.sourceUrl,
            community: metadata.community,
            sourceFile: sourceFile,
            cover:
            {
                index: hasCover ? `${assetsPath}/cover${coverExtension}` : "",
                banner: hasCover ? `${assetsPath}/cover${coverExtension}` : ""
            }
        };

        const filePath = this._fileSystem.joinPath(pageFolder, "metadata.json");
        const text = JSON.stringify(metadataJson, null, 4) + "\n";
        this._fileSystem.writeFile(filePath, text);
    }

    writeContent(pageFolder: string, content: string): void
    {
        const filePath = this._fileSystem.joinPath(pageFolder, "content.md");
        this._fileSystem.writeFile(filePath, content);
    }
}
