// Footer: last-updated date, signed with the Arabic name.
// Content: content/profile.json (lastUpdated, nameArabic).

import { h } from '../lib/dom.js';
import { arabicName } from '../ui/ink.js';

export function footer(profile) {
  return h('footer', { class: 'foot' },
    profile.lastUpdated && h('p', {}, `Last updated ${profile.lastUpdated}.`),
    profile.nameArabic && arabicName(profile.nameArabic, profile.name, 'arabic--sign'),
  );
}
