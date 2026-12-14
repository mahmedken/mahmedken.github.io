# content/

Edit a file and refresh to see the change. Text fields support `[link](url)`, `**bold**` and `*italic*`.

- **Placeholders:** text that is only `[in brackets]` is hidden, and the browser console lists it.
- **`site.json`:** the order of entries is the page order. Delete an entry to hide that section, and leave out `nav` to keep a section out of the menu. `navShort` is an optional shorter label for phones.
- **`profile.json`:** an empty `headshot.src` shows your initials instead. `nameArabic` is optional.
- **`bio.md`:** `[phrase](pub:<bibtex key>)` or `[phrase](project:<id>)` marks a claim: the phrase is underlined, links to that row, and shows its evidence in the margin.
- **`publications.bib`:** custom fields (other tools ignore them).
  - `abbr` names the venue on its tag. A trailing `'26` becomes the tag's year; without one, the tag uses `year`. The tag color comes from the entry type: `@article` is a journal, `@inproceedings` a conference, or a workshop when its booktitle says "Workshop". `@techreport` gets no tag. Override with `category = {journal}` (or `conference`, `workshop`).
  - `note = {To appear}` gets circled.
  - `peerreviewed = {no}` moves the paper under Reports.
  The DOI and "Read online" buttons come from `doi` and `url`.
- **`publication-links.json`:** keyed by BibTeX key. Use it for the PDF, code and thumbnail. Paper PDFs go in `papers/` (`"pdf": "papers/<key>.pdf"`). `""` hides a field. Optional: `thumbnailFit: "cover"` and `thumbnailPosition`.
- **`projects.json`:** `id` sets the anchor (`#proj-<id>`) and is what bio claims point to. `button` is circled in red, while `link` is plain. Each logo in `logos` takes `style`: `"chip"` for a logo on its own dark background, `"tall"` for a two-line lockup.
- **`hobbies.json`:** `icon` is a key in `assets/js/lib/icons.js`.
