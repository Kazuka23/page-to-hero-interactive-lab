import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';
import postcss from 'postcss';
import type { Exercise, Rule } from '../../content/exercises';
import { MAX_SOURCE_LENGTH, safeCss, safeHtml } from './preview';

type Node = DefaultTreeAdapterMap['node'];
type Draft = { html: string; css: string };
export type CheckResult = { status: 'passed' | 'revision' | 'error'; messages: string[] };

function elementText(source: string, tag: string): string | undefined {
  const root = parseFragment(safeHtml(source));
  const collect = (node: Node): string => node.nodeName === '#text' && 'value' in node ? node.value : 'childNodes' in node ? node.childNodes.map(collect).join('') : '';
  const find = (node: Node): string | undefined => {
    if ('tagName' in node && node.tagName === tag) return collect(node).trim();
    if ('childNodes' in node) for (const child of node.childNodes) { const found = find(child); if (found !== undefined) return found; }
  };
  return find(root);
}

function validValue(property: string, value: string): boolean {
  const normalized = value.trim().toLowerCase();
  if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') return CSS.supports(property, normalized);
  if (property === 'font-size') return /^(?:\d+(?:\.\d+)?)(?:px|rem|em|%)$/.test(normalized) && parseFloat(normalized) > 0;
  return /^(?:#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([^;{}]+\))$/i.test(normalized) || ['red', 'blue', 'green', 'black', 'white', 'yellow', 'orange', 'purple', 'pink', 'gray', 'grey', 'transparent', 'rebeccapurple'].includes(normalized);
}

function canonicalValue(property: string, value: string): string {
  let normalized = value.trim().toLowerCase().replace(/\s+/g, '');
  if (property === 'font-size') return normalized;
  const named: Record<string, string> = { white: '#ffffff', black: '#000000', red: '#ff0000', blue: '#0000ff', green: '#008000' };
  normalized = named[normalized] ?? normalized;
  if (/^#[0-9a-f]{3}$/.test(normalized)) return '#' + [...normalized.slice(1)].map(char => char + char).join('');
  const rgb = /^rgb\((\d{1,3}),(\d{1,3}),(\d{1,3})\)$/.exec(normalized);
  if (rgb && rgb.slice(1).every(part => Number(part) <= 255)) return '#' + rgb.slice(1).map(part => Number(part).toString(16).padStart(2, '0')).join('');
  return normalized;
}

function effectiveCss(source: string, selector: string, property: string): string | undefined {
  postcss.parse(source); // Preserve syntax errors for actionable feedback.
  const root = postcss.parse(safeCss(source)); // Check only declarations shown in the preview.
  let winner: { value: string; important: boolean; specificity: number; order: number } | undefined;
  let order = 0;
  root.walkRules(rule => {
    const specificity = rule.selectors.reduce((best, part) => {
      const trimmed = part.trim().toLowerCase();
      return trimmed === selector ? Math.max(best, 1) : trimmed === '*' ? Math.max(best, 0) : best;
    }, -1);
    if (specificity < 0) return;
    rule.walkDecls(property, decl => {
      const candidate = { value: decl.value.trim(), important: Boolean(decl.important), specificity, order: order++ };
      if (!validValue(property, candidate.value)) return;
      if (!winner || Number(candidate.important) > Number(winner.important) ||
        (candidate.important === winner.important && (candidate.specificity > winner.specificity ||
          (candidate.specificity === winner.specificity && candidate.order > winner.order)))) winner = candidate;
    });
  });
  return winner?.value;
}

function checkRule(rule: Rule, draft: Draft, starter: Draft): boolean {
  if (rule.kind === 'html-text-changed') {
    const text = elementText(draft.html, rule.tag);
    return Boolean(text && text !== elementText(starter.html, rule.tag));
  }
  const value = effectiveCss(draft.css, rule.selector, rule.property);
  const initial = effectiveCss(starter.css, rule.selector, rule.property);
  return Boolean(value && (!initial || canonicalValue(rule.property, value) !== canonicalValue(rule.property, initial)));
}

export function validateExercise(exercise: Exercise, draft: Draft): CheckResult {
  if (draft.html.length > MAX_SOURCE_LENGTH || draft.css.length > MAX_SOURCE_LENGTH) return { status: 'error', messages: [`Kode terlalu panjang. Batas tiap file ${MAX_SOURCE_LENGTH.toLocaleString('id-ID')} karakter.`] };
  try {
    const messages = exercise.rules.filter(rule => !checkRule(rule, draft, exercise.starter)).map(rule => rule.feedback);
    return messages.length ? { status: 'revision', messages } : { status: 'passed', messages: ['Latihan ini memenuhi pemeriksaan otomatis. Kompetensi tetap perlu diverifikasi tutor.'] };
  } catch {
    return { status: 'error', messages: ['Kode CSS belum dapat diperiksa. Periksa kurung kurawal dan tanda titik koma.'] };
  }
}
