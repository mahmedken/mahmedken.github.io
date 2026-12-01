// Teaching and mentoring, grouped by role, then "Outside the lab" (hobbies) underneath.
// Content: content/teaching.json ({ role, place, items: [{ term, title, detail?, text? }] }),
// content/hobbies.json.

import { h } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { inline } from '../lib/markdown.js';
import { section } from '../ui/parts.js';

function item({ term, title, detail, text }) {
  return h('li', {},
    h('span', { class: 'dated__date' }, term),
    h('div', {},
      h('span', { class: 'teaching__title' }, inline(title)),
      detail && h('span', { class: 'teaching__detail' }, inline(detail)),
      text && h('p', { class: 'teaching__text' }, inline(text)),
    ),
  );
}

function group({ role, place, items }) {
  return h('div', { class: 'tgroup' },
    h('h3', { class: 'tgroup__role' }, role, place && h('span', { class: 'tgroup__place' }, `, ${place}`)),
    h('ol', { class: 'dated' }, items.map(item)),
  );
}

function hobbies(title, items) {
  if (!title || items.length === 0) return null;
  return [
    h('h3', { class: 'sec__sub' }, title),
    h('ul', { class: 'hobbies' },
      items.map(({ icon: iconName, name, text }) =>
        h('li', {},
          h('span', { class: 'hobby__icon' }, icon(iconName, 22, 1.6)),
          h('span', {},
            h('strong', {}, name),
            text && h('span', { class: 'hobby__text' }, inline(text)),
          ),
        )),
    ),
  ];
}

export function render(config, content) {
  return section(config,
    h('div', { class: 'teaching' }, content.teaching.map(group)),
    hobbies(config.hobbiesTitle, content.hobbies),
  );
}
