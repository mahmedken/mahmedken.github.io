# mahmedken.github.io

Plain HTML/CSS/JS with no build step; GitHub Pages serves it as is.

To edit the text, change the files in `content/` (see `content/README.md`).

## Run locally

```
python3 serve.py
```

Then open http://localhost:8000. Use `serve.py`, not `python3 -m http.server`: the built-in server lets Chrome keep stale JS and CSS, which leaves the page blank or out of date.

## Code

- `assets/js/main.js` renders the sections in the order of `content/site.json`.
- `assets/js/sections/` holds one module per section. Each exports `render(config, content)`, which returns an element or `{ el, start }`.
- `assets/css/tokens.css` holds every color, font and width. The breakpoints (1200px and 860px) are hardcoded in the media queries, because those can't read variables.
- `data-reveal` on an element adds `.is-visible` when it scrolls into view. That's what draws the pen circles (`penRing()` in `ui/ink.js`) and writes in the Arabic name.

To add a section:
1. List its content file in `FILES` in `lib/content.js`.
2. Write `sections/<id>.js`.
3. Register it in `sections/index.js`.
4. Add its entry to `site.json`.

## Sharing

`index.html` sets the link preview (Open Graph). `og:url` and `og:image` must be absolute URLs, so update them if the domain changes. The preview card (`assets/img/og-card.jpg`) and icons (`favicon.ico`, `assets/img/icons/`) are rendered from `../concepts/brand/`.

## Outside this folder

These sit beside `website/`, so they are not deployed:

- `../concepts/`: design concepts and the brand sources. Serve the parent folder on port 8001 to view them.
- `../source-images/`: full-size figures and PDFs behind the thumbnails, plus the original headshot.
