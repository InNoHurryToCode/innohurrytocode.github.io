export class InlineImage
{
    sourcePath: string;
    number: string;
    extension: string;

    constructor(sourcePath: string, number: string, extension: string)
    {
        this.sourcePath = sourcePath;
        this.number = number;
        this.extension = extension;
    }
}
