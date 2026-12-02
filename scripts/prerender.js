// Saves the finished page into index.html, so search engines and AI tools that do not
// run JavaScript read the whole site, not an empty page.
//
//   node scripts/prerender.js <output file>        e.g. node scripts/prerender.js _site/index.html
//
// It builds the page from content/ with the same code the browser runs (assets/js/page.js),
// in a stand-in DOM (linkedom), and writes index.html with the page inside #app. Nothing
// animates here. In the browser, main.js builds the page again over it and starts the
// motion, so visitors see no difference. The deploy workflow runs this; locally there is
// no need to (serve.py shows the page as before).

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = process.argv[2];
if (!output) {
  console.error('Usage: node scripts/prerender.js <output file>');
  process.exit(1);
}

// The stand-in for the browser: a DOM holding index.html, and fetch() reading files from
// this folder (content.js fetches content/*).
const { window, document } = parseHTML(await readFile(path.join(ROOT, 'index.html'), 'utf8'));
globalThis.document = document;
globalThis.Node = window.Node;
globalThis.fetch = async (url) => {
  try {
    return new Response(await readFile(path.join(ROOT, String(url))));
  } catch {
    return new Response(null, { status: 404 });
  }
};

// Imported only now: the page code expects the DOM to be there.
const { mount } = await import('../assets/js/lib/dom.js');
const { loadContent } = await import('../assets/js/lib/content.js');
const { buildPage } = await import('../assets/js/page.js');

const { el } = buildPage(await loadContent());
mount('app', el);
const app = document.getElementById('app');
app.removeAttribute('aria-busy');
// The <noscript> note says the page needs JavaScript; with the page saved in, it does not.
document.querySelector('noscript')?.remove();
// The pen circles' wobble filter (ui/ink.js) does not survive the stand-in DOM intact,
// so leave it out: main.js adds it in the browser.
document.getElementById('rough')?.closest('svg')?.remove();

await writeFile(output, document.toString());
const words = app.textContent.split(/\s+/).filter(Boolean).length;
console.log(`Pre-rendered ${output}: ${words} words of page text.`);
