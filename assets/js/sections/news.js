// News: dated one-liners, newest first.
// Content: content/news.json ({ "date", "text" }; text supports inline Markdown).

import { h } from '../lib/dom.js';
import { inline } from '../lib/markdown.js';
import { section } from '../ui/parts.js';

export function render(config, content) {
  return section(config,
    h('ol', { class: 'dated' },
      content.news.map(({ date, text }) =>
        h('li', {}, h('span', { class: 'dated__date' }, date), h('span', {}, inline(text)))),
    ),
  );
}
