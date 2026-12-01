// Turns parsed BibTeX entries into the pieces a publication card shows.

import { parseBibtex, latexToText, splitAuthors } from './bibtex.js';

// Fields used only by the resume/website, left out of the BibTeX shown to visitors.
const PRIVATE_FIELDS = new Set(['abbr', 'peerreviewed', 'category']);

/**
 * "conference", "journal", "workshop" or "report". Taken from the entry type, or from a
 * `category = {...}` field in the .bib when the type alone would get it wrong.
 */
function category({ type, fields: f }) {
  if (f.category) return latexToText(f.category).toLowerCase();
  if (type === 'article') return 'journal';
  if (type === 'techreport') return 'report';
  return /workshop/i.test(f.booktitle ?? '') ? 'workshop' : 'conference';
}

/** "Venue (SERIES), pp. 1–10, City, 2026" built from whatever fields the entry has. */
export function formatVenue({ type, fields: f }) {
  const t = (name) => latexToText(f[name] ?? '');
  const parts = [];

  if (type === 'article') {
    let journal = t('journal');
    if (f.volume) journal += ` ${t('volume')}`;
    if (f.number) journal += `(${t('number')})`;
    parts.push(journal);
    if (f.pages) parts.push(t('pages'));
  } else if (type === 'techreport') {
    parts.push(t('institution'));
  } else {
    let venue = t('booktitle');
    if (f.series && !f.volume) venue += ` (${t('series')})`;
    parts.push(venue);
    if (f.series && f.volume) parts.push(`${t('series')} ${t('volume')}`);
    if (f.pages) parts.push(`pp. ${t('pages')}`);
    if (f.address) parts.push(t('address'));
  }

  parts.push([t('month'), t('year')].filter(Boolean).join(' '));
  return parts.filter(Boolean).join(', ');
}

/** BibTeX text for the "BibTeX" button: the entry without private fields. */
export function exportBibtex({ type, key, fields }) {
  const lines = Object.entries(fields)
    .filter(([name]) => !PRIVATE_FIELDS.has(name))
    .map(([name, value]) => `  ${name} = {${value}}`);
  return `@${type}{${key},\n${lines.join(',\n')}\n}`;
}

/** Card data for one entry. `extras` comes from content/publication-links.json. */
export function toPublication(entry, extras = {}) {
  const f = entry.fields;
  return {
    key: entry.key,
    year: Number(f.year) || 0,
    peerReviewed: (f.peerreviewed ?? 'yes').toLowerCase() !== 'no',
    title: latexToText(f.title),
    authors: splitAuthors(f.author),
    venue: formatVenue(entry),
    note: latexToText(f.note ?? ''),
    abbr: latexToText(f.abbr ?? ''),
    // "CIKM '26" → "CIKM" and 2026. The year on the label wins over `year`, which for
    // proceedings can be the year they were published rather than the year of the conference.
    venueName: latexToText(f.abbr ?? '').replace(/\s*['’]\d{2}$/, ''),
    venueYear: Number(/['’](\d{2})$/.exec(latexToText(f.abbr ?? ''))?.[1] ?? NaN) + 2000 || Number(f.year) || 0,
    category: category(entry),
    links: {
      pdf: extras.pdf || '',
      code: extras.code || '',
      doi: f.doi ? `https://doi.org/${f.doi}` : '',
      web: f.url || '',
    },
    thumbnail: extras.thumbnail || '',
    thumbnailFit: extras.thumbnailFit === 'cover' ? 'cover' : 'contain',
    thumbnailPosition: extras.thumbnailPosition || '50% 50%',
    bibtex: exportBibtex(entry),
  };
}

/**
 * Every entry in a .bib file as card data, newest first (papers from the same year keep
 * their order in the file).
 * @param {string} bibText - contents of content/publications.bib
 * @param {object} links - content/publication-links.json, keyed by BibTeX key
 */
export function buildPublications(bibText, links = {}) {
  return parseBibtex(bibText)
    .map((entry) => toPublication(entry, links[entry.key]))
    .sort((a, b) => b.year - a.year);
}
