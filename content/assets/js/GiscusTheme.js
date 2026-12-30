export class GiscusTheme
{
    _baseUrl;

    constructor(baseUrl)
    {
        this._baseUrl = baseUrl;
    }

    init()
    {
        window.addEventListener("message", (event) => this._handleMessage(event));
    }

    setTheme(theme)
    {
        const iframe = document.querySelector("iframe.giscus-frame");

        if (!iframe)
        {
            return;
        }

        const themeUrl = theme === "dark"
            ? `${this._baseUrl}assets/css/giscus-dark.css`
            : `${this._baseUrl}assets/css/giscus-light.css`;

        iframe.contentWindow.postMessage(
            { giscus: { setConfig: { theme: themeUrl } } },
            "https://giscus.app"
        );
    }

    _handleMessage(event)
    {
        if (event.origin !== "https://giscus.app")
        {
            return;
        }

        // Giscus iframe is ready — sync theme
        const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
        this.setTheme(currentTheme);
    }
}
