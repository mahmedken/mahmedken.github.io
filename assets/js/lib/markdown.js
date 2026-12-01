// A deliberately small Markdown subset for content files.
// Supported: [link text](https://...), **bold**, *italic*, and links inside bold or italic
// (*[title](https://...)*). Anything else is plain text.

import { h, linkAttrs } from './dom.js';

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

/**
 * Convert one paragraph of inline Markdown into an array of nodes and strings.
 * @param {string} text
 * @param {object} [options]
 * @param {(text: string, href: string) => (Node|string|null)} [options.link]
 *   Builds a link yourself (e.g. for special hrefs like "pub:key"). Return null to
 *   fall back to a normal <a>.
 */
export function inline(text, options = {}) {
  const out = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    out.push(text.slice(last, match.index));
    const [, linkText, href, bold, italic] = match;
    if (linkText) out.push(options.link?.(linkText, href) ?? h('a', linkAttrs(href), linkText));
    else if (bold) out.push(h('strong', {}, inline(bold, options)));
    else if (italic) out.push(h('em', {}, inline(italic, options)));
    last = match.index + match[0].length;
  }
  out.push(text.slice(last));
  return out;
}

/** Split a Markdown document into paragraph strings (blank line between paragraphs). */
export function splitParagraphs(text) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\s*\n\s*/g, ' '))
    .filter(Boolean);
}
