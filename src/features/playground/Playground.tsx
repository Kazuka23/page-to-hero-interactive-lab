import { useEffect, useRef, useState } from 'react';
import { basicSetup } from 'codemirror';
import { EditorView } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import type { Exercise } from '../../content/exercises';
import { MAX_SOURCE_LENGTH, previewDocument } from './preview';
import { validateExercise, type CheckResult } from './validate';
import { getDraft, setDraft, type Draft } from './drafts';

type FileKind = keyof Draft;

function CodeEditor({ file, value, onChange, label }: { file: FileKind; value: string; onChange: (value: string) => void; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  useEffect(() => {
    if (!host.current) return;
    const editor = new EditorView({ parent: host.current, state: EditorState.create({ doc: value, extensions: [basicSetup, file === 'html' ? html() : css(),
      EditorView.lineWrapping, EditorView.contentAttributes.of({ 'aria-label': label }),
      EditorView.updateListener.of(update => { if (update.docChanged) onChangeRef.current(update.state.doc.toString()); }),
      EditorView.theme({ '&': { backgroundColor: '#12221B', color: '#F1F5EE', minHeight: '260px' }, '.cm-content': { fontFamily: 'ui-monospace, Consolas, monospace', fontSize: '14px' }, '.cm-gutters': { backgroundColor: '#12221B', color: '#B4C9BC', border: 'none' }, '.cm-cursor': { borderLeftColor: '#F1F5EE' }, '.cm-activeLine': { backgroundColor: '#214030' }, '.cm-selectionBackground': { backgroundColor: '#37684E !important' } })] }) });
    view.current = editor;
    return () => { editor.destroy(); view.current = null; };
  }, [file, label]);
  useEffect(() => {
    const editor = view.current;
    if (editor && editor.state.doc.toString() !== value) editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } });
  }, [value]);
  return <div className="code-editor" ref={host} />;
}

export function Playground({ exercise }: { exercise: Exercise }) {
  const [draft, setCurrentDraft] = useState<Draft>(() => getDraft(exercise.id) ?? { ...exercise.starter });
  const [file, setFile] = useState<FileKind>(() => exercise.rules.every(rule => rule.kind === 'css-property-changed') ? 'css' : 'html');
  const [viewMode, setViewMode] = useState<'code' | 'preview'>('code');
  const [preview, setPreview] = useState(() => previewDocument(draft.html, draft.css));
  const [result, setResult] = useState<CheckResult | null>(null);
  const tooLong = draft.html.length > MAX_SOURCE_LENGTH || draft.css.length > MAX_SOURCE_LENGTH;
  useEffect(() => {
    const timer = window.setTimeout(() => setPreview(tooLong ? '' : previewDocument(draft.html, draft.css)), 400);
    return () => window.clearTimeout(timer);
  }, [draft, tooLong]);
  function update(value: string) {
    const next = { ...draft, [file]: value };
    setDraft(exercise.id, next);
    setCurrentDraft(next);
    setResult(null);
  }
  function reset() {
    const next = { ...exercise.starter };
    setDraft(exercise.id, next);
    setCurrentDraft(next);
    setPreview(previewDocument(next.html, next.css));
    setResult(null);
  }
  return <div className="playground">
    <div className="playground-instructions"><h2>{exercise.title}</h2><p>{exercise.instructions}</p><p className="muted">Pemeriksaan otomatis hanya menilai latihan ini. Tutor memverifikasi kompetensi secara terpisah.</p></div>
    <div className="mobile-view-switch" aria-label="Tampilan latihan"><button type="button" aria-pressed={viewMode === 'code'} onClick={() => setViewMode('code')}>Kode</button><button type="button" aria-pressed={viewMode === 'preview'} onClick={() => setViewMode('preview')}>Pratinjau</button></div>
    <div className={`playground-code ${viewMode === 'preview' ? 'mobile-hidden' : ''}`}><div className="file-tabs" role="group" aria-label="File kode"><button type="button" aria-pressed={file === 'html'} onClick={() => setFile('html')}>HTML</button><button type="button" aria-pressed={file === 'css'} onClick={() => setFile('css')}>CSS</button></div><p className="editor-label">Editor {file.toUpperCase()}</p><CodeEditor file={file} value={draft[file]} onChange={update} label={`Editor ${file.toUpperCase()}`} /></div>
    <div className={`playground-preview ${viewMode === 'code' ? 'mobile-hidden' : ''}`}><h2>Pratinjau langsung</h2>{tooLong ? <p role="alert">Kode terlalu panjang untuk pratinjau. Batas tiap file {MAX_SOURCE_LENGTH.toLocaleString('id-ID')} karakter.</p> : <iframe title={`Pratinjau ${exercise.title}`} sandbox="" srcDoc={preview} />}</div>
    <div className="playground-actions"><button type="button" onClick={reset}>Atur ulang latihan</button><button type="button" className="primary-action" onClick={() => setResult(validateExercise(exercise, draft))}>Periksa jawaban</button>{result && <div className={`check-feedback ${result.status}`} role="status"><strong>{result.status === 'passed' ? 'Latihan lolos' : result.status === 'revision' ? 'Perlu diperbaiki' : 'Tidak dapat diperiksa'}</strong><ul>{result.messages.map(message => <li key={message}>{message}</li>)}</ul></div>}</div>
  </div>;
}
