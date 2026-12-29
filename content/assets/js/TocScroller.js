export class TocScroller
{
    _tocLinks = [];
    _sections = [];
    _clickedLink = null;
    _clickScrollY = 0;
    _ignoreScroll = false;

    init()
    {
        this._tocLinks = document.querySelectorAll(".nh-toc-list a");
        this._sections = [];

        for (const link of this._tocLinks)
        {
            const id = link.getAttribute("href").slice(1);
            const el = document.getElementById(id);

            if (!el)
            {
                continue;
            }

            this._sections.push({ el, link });

            link.addEventListener("click", () =>
            {
                this._onTocClick(link);
            });
        }

        window.addEventListener("scroll", () =>
        {
            this._updateActive();
        });

        this._updateActive();
    }

    _onTocClick(link)
    {
        // highlight immediately
        for (const l of this._tocLinks)
        {
            l.classList.remove("active");
        }

        link.classList.add("active");
        this._clickedLink = link;
        this._ignoreScroll = true;

        // after click-scroll settles, record position and resume listening
        setTimeout(() =>
        {
            this._clickScrollY = window.scrollY;
            this._ignoreScroll = false;
        }, 300);
    }

    _updateActive()
    {
        // ignore scroll events during click-scroll animation
        if (this._ignoreScroll)
        {
            return;
        }

        // find current section by scroll position
        let current = this._sections[0];

        for (const section of this._sections)
        {
            if (section.el.getBoundingClientRect().top <= 80)
            {
                current = section;
            }
        }

        // if a toc link was clicked, keep its highlight
        // until the user scrolls away manually
        if (this._clickedLink)
        {
            if (Math.abs(window.scrollY - this._clickScrollY) > 100)
            {
                this._clickedLink = null;
            }
            else
            {
                return;
            }
        }

        // normal scroll-spy
        for (const l of this._tocLinks)
        {
            l.classList.remove("active");
        }

        if (current)
        {
            current.link.classList.add("active");
        }
    }
}
