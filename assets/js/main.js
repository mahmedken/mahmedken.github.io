// Entry point: load content/, build the page (page.js), then start the motion (pen
// circles, the Arabic name, the evidence margin).
// On the live site index.html already holds the page, saved at deploy by
// scripts/prerender.js; it is built again here so the motion has live elements to work on.

import { mount } from './lib/dom.js';
import { loadContent } from './lib/content.js';
import { revealOnScroll } from './lib/motion.js';
import { buildPage } from './page.js';
import { followSections } from './sections/rail.js';

async function main() {
  const content = await loadContent();
  const { el, sections, inNav } = buildPage(content);

  mount('app', el);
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
  // Keep the pre-rendered page if there is one: it reads fine without the motion.
  if (!app.firstElementChild) app.textContent = `The page could not load its content: ${error.message}`;
});
