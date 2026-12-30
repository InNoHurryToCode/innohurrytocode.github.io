import { GiscusTheme } from "./GiscusTheme.js";

export class ThemeManager
{
    _storageKey;
    _giscusTheme;
    _mediaQuery;

    constructor(rootUrl)
    {
        this._storageKey = "nh-theme";
        this._giscusTheme = new GiscusTheme(rootUrl);
        this._mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    }

    init()
    {
        // also handle giscus theme
        this._giscusTheme.init();

        // apply saved preference or follow OS
        const saved = localStorage.getItem(this._storageKey);

        if (saved === "dark" || saved === "light")
        {
            this._applyTheme(saved);
        }
        else
        {
            this._followSystem();
        }

        // listen for OS preference changes
        this._mediaQuery.addEventListener("change", () =>
        {
            const saved = localStorage.getItem(this._storageKey);

            // only auto-switch if user hasn't manually chosen
            if (saved === null)
            {
                this._followSystem();
            }
        });
    }

    toggle()
    {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";

        localStorage.setItem(this._storageKey, next);
        this._applyTheme(next);
    }

    reset()
    {
        // clear saved preference, go back to following OS
        localStorage.removeItem(this._storageKey);
        this._followSystem();
    }

    _followSystem()
    {
        const prefersDark = this._mediaQuery.matches;
        const theme = prefersDark ? "dark" : "light";
        this._applyTheme(theme);
    }

    _applyTheme(theme)
    {
        console.log(`Setting theme to: ${theme}`);

        document.documentElement.setAttribute("data-theme", theme);

        if (this._giscusTheme)
        {
            this._giscusTheme.setTheme(theme);
        }
    }
}
