import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { EditorView } from '@codemirror/view';
import { App } from '../app/App';
import { exercises, validateExercises } from '../content/exercises';
import { clearDraftsForTest } from '../features/playground/drafts';
import { MAX_SOURCE_LENGTH, previewDocument, safeCss, safeHtml } from '../features/playground/preview';
import { validateExercise } from '../features/playground/validate';

// JSDOM has no Range geometry; CodeMirror measures selections after edits.
Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
Range.prototype.getBoundingClientRect = () => new DOMRect();

afterEach(() => { cleanup(); clearDraftsForTest(); });
const exercise = (id: string) => exercises.find(item => item.id === id)!;
const check = (id: string, html: string, css = exercise(id).starter.css) => validateExercise(exercise(id), { html, css });

describe('M03 validation', () => {
  it('has unique, linked exercise fixtures', () => expect(validateExercises).not.toThrow());
  it('requires nonempty changed heading and paragraph in the HTML challenge', () => {
    expect(check('1.2-challenge', '<h1>Judul awal</h1><p>Paragraf awal.</p>').status).toBe('revision');
    expect(check('1.2-challenge', '<h1>Baru</h1><p>Paragraf awal.</p>').messages).toContain('Ubah isi <p> menjadi paragraf yang tidak kosong.');
    expect(check('1.2-challenge', '<h1>Baru</h1><p>Isi baru.</p>').status).toBe('passed');
    expect(check('1.2-practice', '<h1> </h1><p>Paragraf awal.</p>').status).toBe('revision');
    expect(check('1.2-practice', '<a href="https://example.test"><h1>Judul tersembunyi</h1></a>').status).toBe('revision');
  });
  it('uses the winning CSS declaration and rejects malformed CSS', () => {
    const html = exercise('1.3-challenge').starter.html;
    expect(check('1.3-challenge', html, 'body { background-color: #eee; } h1 { font-size: 2rem; }').status).toBe('passed');
    expect(check('1.3-practice', html, 'h1 { color: red; color: #1d4ed8; }').status).toBe('revision');
    expect(check('1.3-practice', html, 'h1 { color: #1d4ed8 !important; color: red; }').status).toBe('revision');
    expect(check('1.3-practice', html, 'h1 { color: red; }').status).toBe('passed');
    expect(check('1.3-practice', html, 'h1 { color: rgb(29, 78, 216); }').status).toBe('revision');
    expect(check('1.3-practice', html, 'h1 { color: notacolor; }').status).toBe('revision');
    expect(check('1.3-practice', html, '@media print { h1 { color: red; } }').status).toBe('revision');
    expect(check('1.3-practice', html, '@supports (display: grid) { h1 { color: red; } }').status).toBe('revision');
    expect(check('1.3-practice', html, 'h1 { color: red').status).toBe('error');
  });
  it('limits each input and never evaluates script text', () => {
    expect(check('1.2-practice', '<h1>x</h1>' + 'a'.repeat(MAX_SOURCE_LENGTH)).status).toBe('error');
    expect(check('1.2-practice', '<script>throw Error("executed")</script><h1>Baru</h1>').status).toBe('passed');
  });
});

describe('M03 preview boundary', () => {
  it('drops active elements and resource attributes while retaining teaching markup', () => {
    const output = safeHtml('<h1 onclick="evil()" class="hero">Halo</h1><script>evil()</script><img src="https://example.test/x"><a href="javascript:evil()">click</a><form action="/post"><input></form><p>Isi</p>');
    expect(output).toBe('<h1 class="hero">Halo</h1><p>Isi</p>');
  });
  it('places CSP before student content and prevents style breakout', () => {
    const output = previewDocument('<h1>Halo</h1><iframe src="https://example.test"></iframe>', '</style><script>evil()</script>');
    expect(output).toContain("default-src 'none'; script-src 'none'");
    expect(output.indexOf('Content-Security-Policy')).toBeLessThan(output.indexOf('<body>'));
    expect(output).not.toContain('</style><script>');
    expect(output).not.toContain('<iframe src=');
  });
  it('removes external CSS resources before they reach the frame', () => {
    const css = '@import url("https://example.invalid/a.css"); h1 { color: red; background-image: url("https://example.invalid/x"); font-size: 2rem; }';
    expect(safeCss(css)).toBe('h1{color:red;font-size:2rem;}');
    expect(previewDocument('<h1>Halo</h1>', css)).not.toContain('example.invalid');
  });
});

function edit(value: string) {
  const dom = document.querySelector('.cm-editor') as HTMLElement;
  const view = EditorView.findFromDOM(dom)!;
  act(() => view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } }));
}

describe('M03 playground interaction', () => {
  it('retains each draft across lesson tabs and resets only the active exercise', async () => {
    render(<MemoryRouter initialEntries={['/learn/01/1.2']}><App /></MemoryRouter>);
    await screen.findByRole('heading', {level:1});
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    edit('<h1>Latihan saya</h1><p>Paragraf awal.</p>');
    expect(screen.getByTitle('Pratinjau Ubah judul HTML').getAttribute('srcdoc')).not.toContain('Latihan saya');
    await waitFor(() => expect(screen.getByTitle('Pratinjau Ubah judul HTML').getAttribute('srcdoc')).toContain('Latihan saya'));
    fireEvent.click(screen.getByRole('tab', { name: 'Tantangan' }));
    edit('<h1>Tantangan saya</h1><p>Isi saya.</p>');
    fireEvent.click(screen.getByRole('button', { name: 'Periksa jawaban' }));
    expect(within(screen.getByRole('status')).getByText('Latihan lolos')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Atur ulang latihan' }));
    expect(document.querySelector('.cm-content')?.textContent).toContain('Judul awal');
    fireEvent.click(screen.getByRole('tab', { name: 'Pelajari' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    expect(document.querySelector('.cm-content')?.textContent).toContain('Latihan saya');
    fireEvent.click(screen.getByRole('tab', { name: 'Tantangan' }));
    expect(document.querySelector('.cm-content')?.textContent).toContain('Judul awal');
  });
  it('keeps the iframe sandbox empty', async () => {
    render(<MemoryRouter initialEntries={['/learn/01/1.3']}><App /></MemoryRouter>);
    await screen.findByRole('heading', {level:1});
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    const frame = screen.getByTitle('Pratinjau Ubah warna CSS');
    expect(frame.getAttribute('sandbox')).toBe('');
    expect(frame.getAttribute('srcdoc')).toContain('Content-Security-Policy');
  });
});
