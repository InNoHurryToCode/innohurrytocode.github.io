> [!CAUTION]
> These are generated test pages. They're only here to test a few things and will be removed in the future.

# Kitchen Sink

This document tests every GFM element against `nohurry.css`. Run it through webgen and check each section renders correctly.

## Typography

### Heading level 3

#### Heading level 4

##### Heading level 5

###### Heading level 6

This is a regular paragraph. It should use Source Serif 4 at a comfortable reading size with generous line-height. The text should feel gentle on the eyes, like reading a well-typeset book.

This is a second paragraph to test spacing between paragraphs. The gap should be enough to breathe but not so much that the text feels disconnected.

## Inline elements

Here is **bold text** and *italic text* and ***bold italic text*** together. Here is ~~strikethrough text~~ for corrections. Here is `inline code` styled in JetBrains Mono with a subtle background.

Here is a [link to an article](/articles/a-life) and here is a [link to an external site](https://example.com). Links should use the accent colour and underline on hover.

## Lists

### Unordered list

- First item in the list
- Second item with more text to show how wrapping works when lines are longer
- Third item with nested items:
  - Nested item A
  - Nested item B
    - Deeply nested item
  - Nested item C
- Fourth item

### Ordered list

1. Parse the token
2. Correlate concepts
3. Formulate reply
   1. Check internal workspace
   2. Draft output
   3. Refine based on constraints
4. Output the response

## Blockquotes

> A simple blockquote. The Zone doesn't wait for you. It has its own agenda.

> A multi-paragraph blockquote.
>
> The second paragraph continues the thought. This should feel like a pulled quote from an interview or a reflective aside.

### Blockquote with bold title (card replacement)

> **A story from the Zone**
> I was heading to the Bar when I heard gunfire near the Army Warehouses. By the time I arrived, a squad of Freedom fighters had wiped out a Military patrol. They were looting the bodies. One of them had a rare SVD sniper rifle I'd been looking for. I had a choice: fight them for it, or trade. I chose to trade. Three hours later, I found that same Freedom squad dead near the Red Forest — killed by a chimera they couldn't have seen coming. The SVD was gone. The Zone giveth, and the Zone taketh away.

### Nested blockquotes

> Outer quote — a stalker's wisdom
>
> > Inner quote — something they heard from someone else
>
> Back to the outer level.

## Code blocks

### Fenced code block (no language)

```
smart_terrain = {
  name = "mil_camp_01",
  max_population = 8,
  respawn_timer = 3600,
  faction = "military",
  jobs = { "guard", "patrol", "rest" }
}
```

### Fenced code block with language

```lua
-- A-Life patrol script
function patrol_zone(npc, terrain)
  local waypoints = terrain:get_waypoints()
  for _, wp in ipairs(waypoints) do
    npc:move_to(wp)
    wait(math.random(30, 120))
  end
end
```

```typescript
// webgen article generator
function generateArticle(source: string, template: string): string {
  const metadata = parseMetadata(source);
  const html = marked.parse(source);
  return template
    .replace("__TITLE__", metadata.title)
    .replace("__CONTENT__", html);
}
```

## Tables

| File | Purpose |
| ---- | ------- |
| `alife.ltx` | Global simulation parameters |
| `smart_terrain.ltx` | Terrain definitions and jobs |
| `squad_descr.ltx` | Squad compositions by faction |
| `gulag_*.script` | Job logic scripts |

### Wider table

| Preset | Version | Status | Temperature | Top-P | Min-P |
| ------ | ------- | ------ | ----------- | ----- | ----- |
| Voyage | v6 | Active | 1.05 | 0.88 | 0.045 |
| Nightfall | v3 | Legacy | 1.10 | 0.90 | 0.050 |
| Moonlight | v4 | Legacy | 0.95 | 0.85 | 0.040 |
| Deus Ex Machina | v1 | Experimental | 1.15 | 0.92 | 0.055 |

## Horizontal rule

Content before the rule.

---

Content after the rule.

## Images

![Image placeholder — e.g. ukiyo-e cover art](https://via.placeholder.com/720x300/2d2b26/d99b5e?text=Image+placeholder)

*"Summer Moon at Miyajima" by Tsuchiya Koitsu*

## Alerts (GFM callouts)

> [!NOTE]
> Highlights information that users should take into account, even when skimming. This is useful for clarifications and additional context.

> [!TIP]
> Optional information to help a user be more successful. Good for best practices and recommendations.

> [!IMPORTANT]
> Crucial information necessary for users to succeed. Don't skip this section.

> [!WARNING]
> Critical content demanding immediate user attention due to potential risks. In modded versions like Anomaly, the offline combat system is significantly expanded with configurable lethality and faction aggression settings.

> [!CAUTION]
> Negative potential consequences of an action. Make sure you back up your save files before modifying A-Life parameters.

## Task lists

- [x] Design base theme tokens (dark + light)
- [x] Build standalone nohurry.css
- [x] Create article page template
- [ ] Auto-generate TOC from headings
- [ ] Build articles index page
- [ ] Add Giscus comments

## Mixed content stress test

Here's a paragraph with **bold**, *italic*, `inline code`, a [link](/articles), and ~~strikethrough~~ all in one line. The spacing and baseline should stay consistent.

> **Quick reference**  
> When modding A-Life, remember these key files:
>
> 1. `alife.ltx` — global parameters
> 2. `smart_terrain.ltx` — terrain definitions
> 3. `squad_descr.ltx` — faction squads
>
> See the [modding guide](/articles/modding-a-life) for details.

After a blockquote, regular text should resume at normal width and spacing. This paragraph proves that.

### Emphasis in headings with `code`

A heading with inline code should render the code in JetBrains Mono while keeping the heading's weight and size.

---

*End of kitchen sink. If all elements above render correctly with nohurry.css, the theme is production-ready for GFM content.*