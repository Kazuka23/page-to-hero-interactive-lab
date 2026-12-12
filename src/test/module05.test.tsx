import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../app/App';
import { units } from '../content/curriculum';
import { lessons, validateLessons } from '../content/lessons';
import { guides, validateGuides } from '../content/guides';
import { checkpoints } from '../content/checkpoints';
import { exercises } from '../content/exercises';
import { validateExercise } from '../features/playground/validate';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
async function open(path: string) { render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>); await screen.findByRole('heading', {level:1}); }

describe('M05 full curriculum', () => {
  it('links every approved unit to complete content and a relevant practice', async () => {
    expect(validateLessons).not.toThrow();
    expect(validateGuides).not.toThrow();
    expect(lessons.map(lesson => lesson.unitId)).toEqual(units.map(unit => unit.id));
    expect(lessons.every(lesson => lesson.sections[0].status === 'content' && lesson.sections.some(section => section.kind === 'practice'))).toBe(true);
    expect(lessons.every(lesson => lesson.sections.every(section => section.status !== 'coming-soon'))).toBe(true);
    expect(guides.every(guide => units.some(unit => unit.id === guide.unitId))).toBe(true);
  });
  it('keeps external steps self-reported and shows tutor evidence separately', async () => {
    await open('/learn/02/2.2');
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    const panel = screen.getByRole('tabpanel');
    expect(within(panel).getAllByRole('checkbox')).toHaveLength(3);
    fireEvent.click(within(panel).getAllByRole('checkbox')[0]);
    expect((within(panel).getAllByRole('checkbox')[0] as HTMLInputElement).checked).toBe(true);
    expect(panel.textContent).toContain('Tutor memeriksa struktur folder lokal');
    expect(panel.textContent).toContain('tidak menyimpan atau memberikan kompetensi');
    expect(panel.textContent).not.toContain('C2 tercapai');
  });
  it('retains the brief between Unit 3.1 and Portfolio while the app remains open', async () => {
    await open('/learn/03/3.1');
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    fireEvent.change(screen.getByLabelText(/Tujuan portfolio/), { target: { value: 'Menampilkan karya nyata' } });
    fireEvent.click(screen.getByRole('link', { name: 'Portofolio' }));
    await screen.findByRole('heading', { name: 'Portfolio', level: 1 });
    expect((screen.getByLabelText(/Tujuan portfolio/) as HTMLTextAreaElement).value).toBe('Menampilkan karya nyata');
    expect(screen.getByText(/Semua jawaban disimpan sementara/)).toBeTruthy();
    expect(screen.getByLabelText(/Lokasi folder lokal/)).toBeTruthy();
  });
  it('copies a labelled brief without inventing empty values', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    await open('/portfolio');
    fireEvent.change(screen.getByLabelText(/Tujuan portfolio/), { target: { value: 'Portfolio sekolah' } });
    fireEvent.click(screen.getByRole('button', { name: 'Salin Portfolio Brief' }));
    await vi.waitFor(() => expect(writeText).toHaveBeenCalledOnce());
    expect(writeText.mock.calls[0][0]).toContain('Tujuan portfolio: Portfolio sekolah');
    expect(writeText.mock.calls[0][0]).toContain('Karya yang sudah ada: (belum diisi)');
  });
  it('provides tutor criteria for C2 through C5 without awarding mastery', async () => {
    for (const moduleId of ['02', '03', '04', '05']) {
      expect(checkpoints[moduleId].criteria.length).toBeGreaterThanOrEqual(4);
      expect(checkpoints[moduleId].assessment).toMatch(/Tutor/);
    }
    expect(checkpoints['04'].criteria).toHaveLength(5);
    expect(checkpoints['04'].assessment).toContain('tanpa AI');
    await open('/modules/04');
    expect(screen.getByRole('heading', { name: checkpoints['04'].title })).toBeTruthy();
    expect(screen.getByText(checkpoints['04'].assessment)).toBeTruthy();
  });
  it('distinguishes maintenance playground practice from tutor checked portfolio work', async () => {
    const content = exercises.find(item => item.id === '4.2-practice')!;
    expect(validateExercise(content, content.starter).status).toBe('revision');
    expect(validateExercise(content, { html: '<h1>Baru</h1><p>Isi baru.</p>', css: '' }).status).toBe('passed');
    const styling = exercises.find(item => item.id === '4.4-practice')!;
    expect(validateExercise(styling, styling.starter).status).toBe('revision');
    expect(validateExercise(styling, { html: styling.starter.html, css: 'h1 { color: red; font-size: 2rem; }' }).status).toBe('passed');
    await open('/learn/04/4.2');
    fireEvent.click(screen.getByRole('tab', { name: 'Tantangan' }));
    expect(screen.getByText(/proyek asli, bukan hasil playground/)).toBeTruthy();
  });
  it('shows the official reference resources', async () => {
    await open('/resources');
    expect(screen.getByText('Path relatif')).toBeTruthy();
    const links = screen.getAllByRole('link', { name: /buka tab baru/ });
    expect(links).toHaveLength(3);
    expect(links.every(link => link.getAttribute('rel') === 'noopener noreferrer')).toBe(true);
  });
});
