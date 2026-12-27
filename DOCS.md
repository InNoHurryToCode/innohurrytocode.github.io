# DOCS.md

## Structure

### Global

```
content/
  assets/
  pages/
  templates/
dist/
webgen/
webserver/
```

**Folder**           | **Purpose**
-------------------- | ----------- 
`content/assets/`    | Static web assets, copied wholesale
`content/pages/`:    | The website pages, converted from markdown and metadata into webpages
`content/templates/` | Html templates to reuse accross different pages
`dist/`              | The generated website
`webgen/`            | The website generator
`webserver/`         | A simple node http server for debugging locally

### Pages

```
<page>/
  content.md
  metadata.json
```

**File**        | **Purpose**
--------------- | -----------
`content.md`    | The text on the webpage
`metadata.json` | Additional info

### Templates

```
<template>/
  metadata.json
  template.html
```

**File**        | **Purpose**
--------------- | -----------
`metadata.json` | Additional info
`template.html` | The html template

## Metadata

### Pages

```json
{
    "template": "string",
    "date": "string",
    "author": "string",
    "title": "string"
}
```

**Property** | **Purpose**
------------ | -----------
`template`   | Html template to use, corresponds to `template` folder name.
`date`       | Date of creation
`author`     | Page creator
`title`      | Page title

### Templates

```json
{
    "replace": {
        "<type>": "string"
    }
}
```

**Property** | **Purpose**
------------ | -----------
`replace`    | `Record<string, string>` for where to inject what content.

Possible `<type>` are:

- `generator`: The website generator identifier
- `content`: The `content.md` converted to html
- `date`: the page's `date` metadata
- `author`: the page's `author` metadata
- `title`: the page's `title` metadata

General convention is to denote the replacement string as `__NAME__`.

## Run

### Website Generator

```
cd webgen
node src/index.ts
```

### Webserver

```
cd webserver
node src/index.ts
```

## Deploy

Done through github actions.
In `Settings > Pages > Build and deployment`, set `Source` to `Github Actions`.
