// The rail: section list, contact links and CV down the left side. Under 1200px it
// becomes a bar across the top (layout.css). A pen circle marks the section in view.
// Content: content/site.json (nav labels), content/profile.json (links, CV).

import { h, linkAttrs } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { scrollSpy, reducedMotion } from '../lib/motion.js';
import { penRing, redraw } from '../ui/ink.js';
import { pill } from '../ui/parts.js';

/**
 * @param {Array<{id: string, nav: string, navShort?: string}>} sections - the sections in the nav.
 *   navShort, when set, replaces nav on phones, where the list is a bar across the top.
 */
export function rail(profile, sections) {
  return h('aside', { class: 'rail' },
    h('nav', { class: 'rail__nav', 'aria-label': 'Sections' },
      sections.map(({ id, nav, navShort }) => h('a', { href: `#${id}`, 'data-section': id },
        navShort ? [h('span', { class: 'nav-full' }, nav), h('span', { class: 'nav-short' }, navShort)] : nav)),
      penRing('rail__ring'),
    ),
    h('ul', { class: 'rail__links' },
      profile.links.map(({ label, icon: iconName, href }) =>
        h('li', {}, h('a', linkAttrs(href), h('span', { class: 'rail__icon' }, icon(iconName, 16, 1.8)), label))),
    ),
    profile.cv && pill({ ...profile.cv, icon: 'pdf', solid: true }),
  );
}

/** Move the pen circle to the nav item of the section in view, and draw it there. */
export function followSections(ids) {
  const nav = document.querySelector('.rail__nav');
  const ring = nav.querySelector('.rail__ring');
  const links = ids.map((id) => nav.querySelector(`[data-section="${id}"]`));

  scrollSpy(ids, (i) => {
    links.forEach((a, j) => (j === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (i < 0) {
      ring.style.opacity = '0';
      return;
    }
    const a = links[i];
    Object.assign(ring.style, {
      opacity: '1',
      left: `${a.offsetLeft - 12}px`,
      top: `${a.offsetTop - 5}px`,
      width: `${a.offsetWidth + 24}px`,
      height: `${a.offsetHeight + 10}px`,
    });
    // As a top bar the list can scroll sideways: keep the circled item in view.
    if (nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: Math.max(0, a.offsetLeft - 24), behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
    if (!reducedMotion()) redraw(ring);
  });
}
