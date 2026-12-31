// ================================================================
// Patterns
// ================================================================

// matches any character that is not a lowercase letter or digit
const NON_ALPHANUMERIC_PATTERN = /[^a-z0-9]+/g;

// matches leading and trailing dashes
const LEADING_TRAILING_DASH_PATTERN = /^-+|-+$/g;

// ================================================================
// Slugifier
// ================================================================

export class Slugifier
{
    constructor()
    {
    }

    slugify(title: string): string
    {
        let slug = title.toLowerCase();
        slug = slug.replace(NON_ALPHANUMERIC_PATTERN, "-");
        slug = slug.replace(LEADING_TRAILING_DASH_PATTERN, "");
        return slug;
    }
}
