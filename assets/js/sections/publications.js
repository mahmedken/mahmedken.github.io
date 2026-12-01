// Publications: one row per paper, thumbnail on the left, venue tag in the margin.
// Peer-reviewed papers first, then the rest under config.otherTitle.
// Content: content/publications.bib, content/publication-links.json.

import { h, linkAttrs } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { penRing } from '../ui/ink.js';
import { section, venueTag } from '../ui/parts.js';

// Buttons under each paper, in this order. A button shows only when its link is set.
const LINKS = [
  { field: 'pdf', label: 'PDF', icon: 'pdf' },
  { field: 'code', label: 'Code', icon: 'code' },
  { field: 'doi', label: 'DOI', icon: 'doi' },
  { field: 'web', label: 'Read online', icon: 'web' },
];

/** The id of a paper's row, for links like #pub-ahmed2026stance. */
export const pubAnchor = (p) => `pub-${p.key}`;

/** "A, B, Mohamed Ahmed, C" with his name in bold. */
function authors(list, me) {
  return list.flatMap((name, i) => [i > 0 ? ', ' : '', name === me ? h('strong', {}, name) : name]);
}

function bibtexToggle(p) {
  const box = h('pre', { class: 'bibtex', id: `bib-${p.key}`, hidden: true }, p.bibtex);
  const button = h('button', {
    type: 'button',
    class: 'pill',
    'aria-expanded': 'false',
    'aria-controls': box.id,
    onClick: () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      box.hidden = open;
    },
  }, icon('quote', 15, 2), 'BibTeX');
  return { button, box };
}

function thumbnail(p) {
  if (!p.thumbnail) return h('span', { class: 'thumb' });
  return h('img', {
    class: `thumb thumb--${p.thumbnailFit}`,
    src: p.thumbnail,
    alt: '',
    loading: 'lazy',
    style: `object-position: ${p.thumbnailPosition}`,
  });
}

function row(p, me) {
  const bib = bibtexToggle(p);
  return h('article', { class: 'split row', id: pubAnchor(p), 'data-reveal': true },
    h('div', { class: 'row__main' },
      thumbnail(p),
      h('div', { class: 'row__text' },
        h('h3', { class: 'row__title' }, p.title),
        h('p', { class: 'pub__authors' }, authors(p.authors, me)),
        h('p', { class: 'pub__venue' }, p.venue),
        h('p', { class: 'pills' },
          LINKS.filter(({ field }) => p.links[field]).map(({ field, label, icon: iconName }) =>
            h('a', { class: 'pill', ...linkAttrs(p.links[field]) }, icon(iconName, 15, 2), label)),
          bib.button,
        ),
        bib.box,
      ),
    ),
    h('div', { class: 'row__margin' },
      venueTag(p),
      p.note && h('span', { class: 'circled' }, p.note.toLowerCase(), penRing()),
    ),
  );
}

export function render(config, content) {
  const me = content.profile.name;
  const reviewed = content.publications.filter((p) => p.peerReviewed);
  const other = content.publications.filter((p) => !p.peerReviewed);
  return section(config,
    reviewed.map((p) => row(p, me)),
    other.length > 0 && h('h3', { class: 'sec__sub' }, config.otherTitle || 'Other'),
    other.map((p) => row(p, me)),
  );
}
