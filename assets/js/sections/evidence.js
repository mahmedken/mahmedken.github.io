// Evidence for the claims in the bio (used by about.js).
//
// In content/bio.md, a link to "pub:<bibtex key>" or "project:<project id>" marks a claim:
//   I work on [stance detection](pub:ahmed2026stance) ...
// The claim links to that paper or project further down the page, and its figure, venue
// or partner logo shows in the margin beside the bio. The margin moves on to the next
// claim every few seconds, and shows a claim right away on hover or keyboard focus.

import { h } from '../lib/dom.js';
import { reducedMotion } from '../lib/motion.js';
import { logo, venue, venueTag } from '../ui/parts.js';
import { pubAnchor } from './publications.js';
import { projectAnchor } from './projects.js';

const CYCLE_MS = 4600;
const CLAIM_HREF = /^(pub|project):(.+)$/;

/** What the margin shows for a paper. */
function fromPublication(p) {
  return { title: p.title, label: p.abbr, pub: p, image: p.thumbnail, fit: p.thumbnailFit, href: `#${pubAnchor(p)}` };
}

/** What the margin shows for a project. Its logos stand in for a venue label. */
function fromProject(p, i) {
  return { title: p.title, label: p.context, logos: p.logos || [], image: p.image, fit: 'cover', href: `#${projectAnchor(p, i)}` };
}

/**
 * A `link` option for markdown.js `inline()`: turns "pub:" and "project:" links into
 * claims and collects them in `claims`. Other links are left alone (returns null).
 */
export function claimLinker(content, claims) {
  return (text, href) => {
    const match = CLAIM_HREF.exec(href);
    if (!match) return null;
    const [, kind, key] = match;
    let item = null;
    if (kind === 'pub') {
      const p = content.publications.find((pub) => pub.key === key);
      item = p && fromPublication(p);
    } else {
      const i = content.projects.findIndex((project) => project.id === key);
      item = i >= 0 && fromProject(content.projects[i], i);
    }
    if (!item) {
      console.warn(`bio.md: no ${kind === 'pub' ? 'paper' : 'project'} with id "${key}"; showing "${text}" as plain text.`);
      return text;
    }
    const el = h('a', { class: 'claim', href: item.href }, text);
    claims.push({ el, item });
    return el;
  };
}

/** The margin card: figure, then a quiet line (venue tag or partner logos), then a title. */
function card(item) {
  const hasLogos = item.logos?.length > 0;
  const media = item.image
    ? h('img', { class: `evidence__img evidence__img--${item.fit}`, src: item.image, alt: '' })
    : h('span', { class: 'evidence__cover' }, item.title);
  return [
    h('a', { class: 'evidence__media', href: item.href, tabindex: '-1', 'aria-hidden': 'true' }, media),
    h('p', { class: 'evidence__meta' },
      hasLogos ? item.logos.map(logo) : (item.pub && venueTag(item.pub)) || venue(item.label)),
    // When logos already name the project, the line under them gives its context instead.
    h('a', { class: 'evidence__title', href: item.href }, hasLogos ? item.label : item.title),
  ];
}

/** The empty margin panel; runEvidence fills it. */
export function evidencePanel() {
  return h('div', { class: 'evidence' });
}

/** Start showing evidence: the first claim now, then one after another. */
export function runEvidence({ section, claims, panel }) {
  if (claims.length === 0) return;
  let current = -1;
  let held = false;   // the visitor is pointing at a claim or at the card
  let visible = true; // the about section is on screen

  const show = (k) => {
    if (k === current) return;
    current = k;
    claims.forEach((claim, j) => claim.el.classList.toggle('is-active', j === k));
    panel.replaceChildren(...card(claims[k].item));
    panel.classList.remove('is-new');
    void panel.offsetWidth; // restart the fade-in
    panel.classList.add('is-new');
  };

  const hold = (el, onEnter) => {
    el.addEventListener('mouseenter', () => { held = true; onEnter?.(); });
    el.addEventListener('mouseleave', () => { held = false; });
    el.addEventListener('focus', () => { held = true; onEnter?.(); });
    el.addEventListener('blur', () => { held = false; });
  };
  claims.forEach((claim, k) => hold(claim.el, () => show(k)));
  hold(panel);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(section);
  }

  show(0);
  if (reducedMotion()) return;
  setInterval(() => {
    if (!held && visible && !document.hidden) show((current + 1) % claims.length);
  }, CYCLE_MS);
}
