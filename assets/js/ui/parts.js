// Small building blocks shared by several sections. Styles: assets/css/components.css.

import { h, linkAttrs } from '../lib/dom.js';
import { icon } from '../lib/icons.js';

/**
 * The frame every section except About uses: a <section> with a ruled title.
 * @param {{id: string, title: string}} config - the section's entry in content/site.json
 * @param {...any} children
 */
export function section(config, ...children) {
  const titleId = `${config.id}-title`;
  return h('section', { class: 'sec', id: config.id, 'aria-labelledby': titleId },
    h('h2', { class: 'sec__title', id: titleId }, config.title),
    children,
  );
}

/** A rounded link with an icon, e.g. "PDF" or "Google Scholar". */
export function pill({ href, label, icon: iconName, solid = false }) {
  return h('a', { class: `pill${solid ? ' pill--solid' : ''}`, ...linkAttrs(href) },
    iconName && icon(iconName, 15, 2),
    label,
  );
}

/** Contact links from profile.json, then the CV, as pills. */
export function contactPills(profile) {
  return [
    profile.links.map((link) => pill(link)),
    profile.cv && pill({ ...profile.cv, icon: 'pdf', solid: true }),
  ];
}

/**
 * A partner logo. style "chip": the logo has its own dark background (rounded corners);
 * style "tall": a two-line lockup, shown taller.
 */
export function logo({ src, alt, style }) {
  return h('img', { class: `logo${style ? ` logo--${style}` : ''}`, src, alt, loading: 'lazy' });
}

/** A short label in typewriter type, e.g. a project's context line. */
export function venue(text) {
  return text ? h('span', { class: 'venue' }, text) : null;
}

const TAGGED = { conference: 'Conference', journal: 'Journal', workshop: 'Workshop' };

/**
 * A paper's venue tag: the venue filled in its category's color, the year outlined.
 * Only conference, journal and workshop papers get one (reports don't).
 */
export function venueTag(p) {
  if (!p.venueName || !(p.category in TAGGED)) return null;
  return h('span', { class: `vtag vtag--${p.category}`, title: `${TAGGED[p.category]} paper` },
    h('span', { class: 'vtag__name' }, p.venueName),
    p.venueYear > 0 && h('span', { class: 'vtag__year' }, String(p.venueYear)),
  );
}

/** Initials for the empty photo circle: "Mohamed Ahmed" → "MA". */
export function initials(name) {
  return name.split(/\s+/).filter(Boolean).map((word) => word[0]).join('').slice(0, 2).toUpperCase();
}
