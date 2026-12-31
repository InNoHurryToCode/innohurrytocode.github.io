import { FileSystem } from "../../shared/src/FileSystem.ts";
import { InlineImage } from "./InlineImage.ts";

// ================================================================
// Constants
// ================================================================

const COVER_EXTENSIONS = [".jpeg", ".jpg", ".png", ".webp"];

// ================================================================
// ImageHandler
// ================================================================

export class ImageHandler
{
    _fileSystem: FileSystem;

    constructor(fileSystem: FileSystem)
    {
        this._fileSystem = fileSystem;
    }

    findCoverImage(sourceFolder: string, baseName: string): string | null
    {
        for (const extension of COVER_EXTENSIONS)
        {
            const coverPath = this._fileSystem.joinPath(sourceFolder, baseName + extension);

            if (this._fileSystem.exists(coverPath))
            {
                return coverPath;
            }
        }

        return null;
    }

    findInlineImages(sourceFolder: string, baseName: string): InlineImage[]
    {
        const images: InlineImage[] = [];
        const files = this._fileSystem.getFiles(sourceFolder);
        const inlinePrefix = baseName + " - img";

        for (const file of files)
        {
            if (!file.startsWith(inlinePrefix))
            {
                continue;
            }

            const remainder = file.slice(inlinePrefix.length);
            const extension = this._fileSystem.getExtension(remainder);
            const number = remainder.replace(extension, "");
            const sourcePath = this._fileSystem.joinPath(sourceFolder, file);

            const inlineImage = new InlineImage(sourcePath, number, extension);
            images.push(inlineImage);
        }

        images.sort(compareByNumber);
        return images;
    }

    copyCoverImage(coverPath: string, assetsFolder: string): string
    {
        const extension = this._fileSystem.getExtension(coverPath);
        const destination = this._fileSystem.joinPath(assetsFolder, "cover" + extension);
        this._fileSystem.copyFile(coverPath, destination);
        return extension;
    }

    copyInlineImages(inlineImages: InlineImage[], assetsFolder: string): void
    {
        for (const image of inlineImages)
        {
            const destination = this._fileSystem.joinPath(assetsFolder, "img" + image.number + image.extension);
            this._fileSystem.copyFile(image.sourcePath, destination);
        }
    }
}

// ================================================================
// Helper functions
// ================================================================

function compareByNumber(a: InlineImage, b: InlineImage): number
{
    return parseInt(a.number) - parseInt(b.number);
}
