// Every section the page can show, by the id used in content/site.json.
//
// A section module exports render(config, content):
//   config  - the section's entry in content/site.json (id, nav, title, ...)
//   content - everything loaded by lib/content.js
// render returns an element, or { el, start } when something has to run once the
// section is on the page (start is then called with no arguments).
//
// To add a section: write sections/<id>.js, register it below, and add
// { "id": "<id>", "nav": "...", "title": "..." } to content/site.json where it should appear.

import * as about from './about.js';
import * as news from './news.js';
import * as publications from './publications.js';
import * as projects from './projects.js';
import * as teaching from './teaching.js';

export const SECTIONS = { about, news, publications, projects, teaching };
