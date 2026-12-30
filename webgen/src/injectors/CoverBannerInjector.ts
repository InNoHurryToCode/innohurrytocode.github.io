import type { IContentInjector } from "./IContentInjector.ts";

export class CoverBannerInjector implements IContentInjector
{
    type: string;

    constructor()
    {
        this.type = "cover-banner";
    }

    inject(page: string, metadata: any): string
    {
        const filepath = metadata["cover"]?.["banner"] ?? "";
        return filepath;
    }
}
