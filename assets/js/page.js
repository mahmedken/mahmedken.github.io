// Builds the whole page from the loaded content: the rail, then the sections in the order
// content/site.json lists them, then the footer. Nothing here moves or animates; main.js
// starts that once the page is in place.
// Used in the browser by main.js, and at deploy by scripts/prerender.js, which saves the
// result into index.html so the text is there for readers that do not run JavaScript.

import { h } from './lib/dom.js';
import { SECTIONS } from './sections/index.js';
import { rail } from './sections/rail.js';
import { footer } from './sections/footer.js';

function buildSections(content) {
  return content.site.sections.flatMap((config) => {
    const module = SECTIONS[config.id];
    if (!module) {
      console.warn(`content/site.json lists a section "${config.id}" that sections/index.js does not know.`);
      return [];
    }
    const out = module.render(config, content);
    return out instanceof Node ? [{ config, el: out }] : [{ config, ...out }];
  });
}

/**
 * @returns {{ el: Element, sections: Array<{config, el, start?}>, inNav: Array }}
 *   el is the page; sections and inNav are what main.js needs to start the motion.
 */
export function buildPage(content) {
  const sections = buildSections(content);
  const inNav = sections.map((s) => s.config).filter((config) => config.nav);
  const el = h('div', { class: 'layout' },
    rail(content.profile, inNav),
    h('main', { class: 'content' }, sections.map((s) => s.el), footer(content.profile)),
  );
  return { el, sections, inNav };
}
