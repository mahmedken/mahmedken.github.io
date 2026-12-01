// Entry point: load content/, build the page in the order content/site.json lists the
// sections, then start the motion (pen circles, the Arabic name, the evidence margin).

import { h, mount } from './lib/dom.js';
import { loadContent } from './lib/content.js';
import { revealOnScroll } from './lib/motion.js';
import { SECTIONS } from './sections/index.js';
import { rail, followSections } from './sections/rail.js';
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

async function main() {
  const content = await loadContent();
  const sections = buildSections(content);
  const inNav = sections.map((s) => s.config).filter((config) => config.nav);

  mount('app',
    h('div', { class: 'layout' },
      rail(content.profile, inNav),
      h('main', { class: 'content' }, sections.map((s) => s.el), footer(content.profile)),
    ),
  );
  document.getElementById('app').removeAttribute('aria-busy');

  sections.forEach((s) => s.start?.());
  revealOnScroll();
  followSections(inNav.map((config) => config.id));

  // The page is built after load, so a #section in the address only resolves now.
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

main().catch((error) => {
  console.error(error);
  const app = document.getElementById('app');
  app.removeAttribute('aria-busy');
  app.textContent = `The page could not load its content: ${error.message}`;
});
