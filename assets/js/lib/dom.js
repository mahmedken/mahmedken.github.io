// Small helper for building DOM elements without writing HTML strings.
// Text is always inserted as text, never as HTML, so content files cannot inject markup.

/**
 * Create an element.
 * @param {string} tag - element name, e.g. "p" or "a"
 * @param {object} [attrs] - attributes; `class` sets className, `on*` adds event listeners
 * @param {...(Node|string|null|false|Array)} children - nested children; falsy values are skipped
 */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (name === 'class') el.className = value;
    else if (name.startsWith('on') && typeof value === 'function') el.addEventListener(name.slice(2).toLowerCase(), value);
    else el.setAttribute(name, value === true ? '' : String(value));
  }
  append(el, children);
  return el;
}

/** Append children (strings, nodes, nested arrays) to a parent. */
export function append(parent, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false || child === '') continue;
    parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return parent;
}

/** Replace everything inside a mount point. */
export function mount(target, ...children) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) throw new Error(`Mount point not found: ${target}`);
  el.replaceChildren();
  return append(el, children);
}

/** True for http(s) links, which should open in a new tab. */
export function isExternal(href) {
  return /^https?:\/\//.test(href);
}

/** True for links to a PDF, which open in a new tab to read there rather than download. */
export function isPdf(href) {
  return /\.pdf(?:[?#].*)?$/i.test(href);
}

/** Attributes for a link: external links and PDFs open in a new tab safely. */
export function linkAttrs(href) {
  return isExternal(href) || isPdf(href) ? { href, target: '_blank', rel: 'noopener' } : { href };
}
