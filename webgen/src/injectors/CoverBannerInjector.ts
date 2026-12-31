import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// CoverBannerInjector
// ================================================================

export class CoverBannerInjector implements IContentInjector
{
    type: string;

    constructor()
    {
        this.type = "cover-banner";
    }

    inject(page: string, metadata: any): string
    {
        const bannerPath = metadata["cover"]?.["banner"] ?? "";
        return bannerPath;
    }
}
