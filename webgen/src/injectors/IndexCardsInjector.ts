import { IndexCardsGenerator } from "../generators/IndexCardsGenerator.ts";
import type { IContentInjector } from "./IContentInjector.ts";

// ================================================================
// IndexCardsInjector
// ================================================================

export class IndexCardsInjector implements IContentInjector
{
    type: string;
    _indexCardsGenerator: IndexCardsGenerator;

    constructor(indexCardsGenerator: IndexCardsGenerator, type: string)
    {
        this.type = type;
        this._indexCardsGenerator = indexCardsGenerator;
    }

    inject(page: string, metadata: any): string
    {
        const result = this._indexCardsGenerator.process();
        return result.cards;
    }
}
