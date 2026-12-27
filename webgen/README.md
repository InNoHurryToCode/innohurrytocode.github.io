# @innohurrytocode/webgen

A simple markdown website generator to use with github pages.

## Requirements

- Node 24 LTS

## Setup

```
content/
  assets/
    css/
      <style sheets here>
  pages/
    <page folder>/
      metadata.json  <-- page info (date, category, assets, etc) 
      content.md     <-- the page's written markdown
  templates/
    <html here>
dist/
  <the generated github pages website>
webgen/
  <this project>
```

## Run

To generate the website:

```
node src/index.ts
```
