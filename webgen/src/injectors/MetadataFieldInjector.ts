import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// MetadataFieldInjector
// ================================================================

export class MetadataFieldInjector implements IContentInjector
{
    type: string;
    _field: string;

    constructor(type: string, field: string)
    {
        this.type = type;
        this._field = field;
    }

    inject(page: string, metadata: any): string
    {
        return metadata[this._field] ?? "";
    }
}
