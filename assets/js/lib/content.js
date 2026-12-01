// Loads the files in content/ and tidies them into what the sections render.
// To add a content file: list it in FILES; sections then read it as content.<name>.

import { buildPublications } from './citation.js';
import { splitParagraphs } from './markdown.js';

const DIR = 'content';

const FILES = {
  site: 'site.json',
  profile: 'profile.json',
  bio: 'bio.md',
  news: 'news.json',
  publications: 'publications.bib',
  publicationLinks: 'publication-links.json',
  projects: 'projects.json',
  teaching: 'teaching.json',
  hobbies: 'hobbies.json',
};

/** True for text in square brackets on its own, e.g. "[A line about training]": not written yet. */
export const isPlaceholder = (text) => /^\s*\[[^\]]*\]\s*$/.test(text || '');

async function load(name) {
  const response = await fetch(`${DIR}/${name}`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Could not load ${DIR}/${name} (HTTP ${response.status})`);
  if (!name.endsWith('.json')) return response.text();
  try {
    return await response.json();
  } catch (error) {
    throw new Error(`${DIR}/${name} is not valid JSON: ${error.message}`);
  }
}

/** Load every file in FILES in parallel and return them ready to render. */
export async function loadContent() {
  const names = Object.keys(FILES);
  const files = await Promise.all(names.map((name) => load(FILES[name])));
  const raw = Object.fromEntries(names.map((name, i) => [name, files[i]]));

  // Placeholders are left off the page and listed in the console instead.
  const todo = [];
  const written = (text, where) => {
    if (!isPlaceholder(text)) return text;
    todo.push(where);
    return '';
  };

  const content = {
    ...raw,
    bio: splitParagraphs(raw.bio).filter((p, i) => written(p, `bio.md, paragraph ${i + 1}`)),
    publications: buildPublications(raw.publications, raw.publicationLinks),
    hobbies: raw.hobbies.map((hobby) => ({ ...hobby, text: written(hobby.text, `hobbies.json, ${hobby.name}`) })),
  };

  if (todo.length > 0) console.info(`Not written yet (hidden on the page):\n  ${todo.join('\n  ')}`);
  return content;
}
