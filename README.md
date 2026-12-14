# mahmedken.github.io
Personal website
## Run locally

```
python3 serve.py
```

Open http://localhost:8000.

## Edit content

Everything on the page comes from `content/`. Edit a file, save, refresh. Details per file: `content/README.md`.

## Structure

```
content/      text, publications, projects, teaching (edit these)
papers/       paper PDFs, linked from content/publication-links.json
assets/img/   photos, logos, thumbnails
assets/css/   styles (colors and fonts in tokens.css)
assets/js/    code that builds the page
index.html    page shell
serve.py      local server
scripts/      prerender.js: saves the built page into index.html at deploy
```
