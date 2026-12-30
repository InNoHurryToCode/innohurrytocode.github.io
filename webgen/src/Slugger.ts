import GithubSlugger from "github-slugger";

export class Slugger
{
    _slugger: GithubSlugger;

    constructor()
    {
        this._slugger = new GithubSlugger();
    }

    slugify(text: string): string
    {
        const lowercase = text.toLowerCase();
        const slug = this._slugger.slug(lowercase);
        return slug;
    }

    reset(): void
    {
        this._slugger.reset();
    }
}
