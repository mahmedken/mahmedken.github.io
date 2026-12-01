// About: headshot in a pen loop, the name in English and Arabic, the bio, and the
// evidence for its claims in the margin.
// Content: content/profile.json, content/bio.md (see evidence.js for claim links).

import { h } from '../lib/dom.js';
import { inline } from '../lib/markdown.js';
import { arabicName, penRing } from '../ui/ink.js';
import { contactPills, initials } from '../ui/parts.js';
import { claimLinker, evidencePanel, runEvidence } from './evidence.js';

function photo({ name, headshot }) {
  const inner = headshot?.src
    ? h('img', { class: 'photo', src: headshot.src, alt: headshot.alt || name })
    : h('div', { class: 'photo photo--empty', 'aria-hidden': 'true' }, initials(name));
  return h('div', { class: 'hero__photo', 'data-reveal': true },
    h('div', { class: 'photo-frame' }, inner, penRing('', 'loop')),
  );
}

export function render(config, content) {
  const { profile } = content;
  const claims = [];
  const link = claimLinker(content, claims);
  const bio = h('div', { class: 'bio' },
    content.bio.map((text) => h('p', {}, inline(text, { link }))),
  );
  const panel = evidencePanel();

  const el = h('section', { class: 'hero', id: config.id, 'aria-label': config.nav || 'About' },
    h('div', { class: 'hero__top' },
      photo(profile),
      h('div', { class: 'names' },
        h('h1', { class: 'name' }, profile.name),
        profile.nameArabic && arabicName(profile.nameArabic, profile.name, 'arabic--hero'),
      ),
    ),
    h('div', { class: 'split hero__body' },
      h('div', {},
        bio,
        h('p', { class: 'hero__links' }, contactPills(profile)),
      ),
      h('div', { class: 'hero__margin' }, claims.length > 0 && panel),
    ),
  );

  return { el, start: () => runEvidence({ section: el, claims, panel }) };
}
