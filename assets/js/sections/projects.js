// Projects: one row per project, image on the left, partner logos and links in the margin.
// Content: content/projects.json.

import { h, linkAttrs } from '../lib/dom.js';
import { inline } from '../lib/markdown.js';
import { penRing } from '../ui/ink.js';
import { logo, section } from '../ui/parts.js';

/** The id of a project's row, for links like #proj-truemedia. */
export const projectAnchor = (p, i) => `proj-${p.id || i}`;

function image(p) {
  if (!p.image) return h('span', { class: 'thumb thumb--wide thumb--text' }, p.title);
  return h('img', { class: 'thumb thumb--cover thumb--wide', src: p.image, alt: p.imageAlt || '', loading: 'lazy' });
}

function row(p, i) {
  return h('article', { class: 'split row', id: projectAnchor(p, i), 'data-reveal': true },
    h('div', { class: 'row__main' },
      image(p),
      h('div', { class: 'row__text' },
        h('h3', { class: 'row__title' }, p.title),
        p.context && h('p', { class: 'project__context' }, p.context),
        h('p', {}, inline(p.description)),
      ),
    ),
    h('div', { class: 'row__margin' },
      p.logos?.length > 0 && h('div', { class: 'logos' }, p.logos.map(logo)),
      // "button": the main call to action, circled in red. "link": a plain link.
      p.button && h('a', { class: 'cta', ...linkAttrs(p.button.href) }, `${p.button.label} →`, penRing()),
      p.link && h('a', { class: 'project__link', ...linkAttrs(p.link.href) }, `${p.link.label} →`),
    ),
  );
}

export function render(config, content) {
  return section(config, content.projects.map(row));
}
