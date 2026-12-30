import { NodePackage } from "../NodePackage.ts";
import type { IContentInjector } from "./IContentInjector.ts";

export class GeneratorInjector implements IContentInjector
{
    type: string;
    _nodePackage: NodePackage;

    constructor(nodePackage: NodePackage)
    {
        this.type = "generator";
        this._nodePackage = nodePackage;
    }

    inject(page: string, metadata: any): string
    {
        const generator = `${this._nodePackage.author}/${this._nodePackage.name} v${this._nodePackage.version}`;
        return generator;
    }
}
