import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';
import postcss from 'postcss';

export const MAX_SOURCE_LENGTH = 20_000;
const allowed = new Set(['h1', 'h2', 'h3', 'p', 'div', 'section', 'main', 'span', 'strong', 'em', 'br', 'ul', 'ol', 'li']);
type Node = DefaultTreeAdapterMap['node'];
const escapeText = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeAttr = (value: string) => escapeText(value).replaceAll('"', '&quot;');

export function safeHtml(html: string): string {
  const render = (node: Node): string => {
    if (node.nodeName === '#text' && 'value' in node) return escapeText(node.value);
    if (!('tagName' in node) || !allowed.has(node.tagName)) return '';
    const attrs = node.attrs.filter(attr => ['id', 'class'].includes(attr.name))
      .map(attr => ` ${attr.name}="${escapeAttr(attr.value)}"`).join('');
    if (node.tagName === 'br') return '<br>';
    return `<${node.tagName}${attrs}>${node.childNodes.map(render).join('')}</${node.tagName}>`;
  };
  return parseFragment(html).childNodes.map(render).join('');
}

export function safeCss(source: string): string {
  try {
    const root = postcss.parse(source);
    return root.nodes.flatMap(node => {
      if (node.type !== 'rule') return [];
      const selectors = node.selectors.map(selector => selector.trim().toLowerCase()).filter(selector => ['body', 'h1', 'p', '*'].includes(selector));
      if (!selectors.length) return [];
      const declarations = node.nodes.flatMap(child => {
        if (child.type !== 'decl' || !['color', 'background-color', 'font-size'].includes(child.prop.toLowerCase())) return [];
        const value = child.value.trim();
        if (!/^[#a-z\d\s.,()%+-]+$/i.test(value) || /(?:url|var|image-set|expression|import)/i.test(value)) return [];
        return [`${child.prop.toLowerCase()}:${value}${child.important ? ' !important' : ''};`];
      });
      return declarations.length ? [`${selectors.join(',')}{${declarations.join('')}}`] : [];
    }).join('\n');
  } catch { return ''; }
}

export function previewDocument(html: string, css: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src 'none'; font-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'"><style>${safeCss(css)}</style></head><body>${safeHtml(html)}</body></html>`;
}
