import type { IContentInjector } from "./IContentInjector.ts";

export class RootUrlInjector implements IContentInjector
{
    type: string;
    _rootUrl: string;

    constructor(rootUrl: string)
    {
        this.type = "rooturl";
        this._rootUrl = rootUrl;
    }

    inject(page: string, metadata: any): string
    {
        return this._rootUrl;
    }
}
