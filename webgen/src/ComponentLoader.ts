import { FileSystem } from "./FileSystem.ts";

// ================================================================
// Patterns
// ================================================================

// matches {{TOKEN_NAME}} placeholders in component HTML
const COMPONENT_TOKEN_PATTERN = /\{\{(\w+)\}\}/g;

// ================================================================
// ComponentLoader
// ================================================================

export class ComponentLoader
{
    _fileSystem: FileSystem;
    _contentPath: string;
    _cache: Map<string, string>;

    constructor(fileSystem: FileSystem, contentPath: string)
    {
        this._fileSystem = fileSystem;
        this._contentPath = contentPath;
        this._cache = new Map();
    }

    load(componentName: string): string
    {
        const cached = this._cache.get(componentName);

        if (cached !== undefined)
        {
            return cached;
        }

        const filePath = this._fileSystem.joinPath(this._contentPath, "components", componentName + ".html");
        const content = this._fileSystem.readFile(filePath);
        this._cache.set(componentName, content);
        return content;
    }

    fill(componentHtml: string, values: Record<string, string>): string
    {
        const result = componentHtml.replace(COMPONENT_TOKEN_PATTERN, (match, tokenName) =>
        {
            const value = values[tokenName];

            if (value !== undefined)
            {
                return value;
            }

            return match;
        });

        return result;
    }
}
