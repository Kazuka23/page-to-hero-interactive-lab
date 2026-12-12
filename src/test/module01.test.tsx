import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../app/App';
import { lessons } from '../content/lessons';
import { exercises } from '../content/exercises';
import { c1Checkpoint } from '../content/checkpoints';
import { validateExercise } from '../features/playground/validate';

afterEach(cleanup);
async function open(path: string) { render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>); await screen.findByRole('heading', {level:1}); }

describe('M04 Module 01', () => {
  it('provides complete learning content and the intended activities for all five units', async () => {
    const module01 = lessons.filter(lesson => lesson.unitId.startsWith('1.'));
    expect(module01.map(lesson => lesson.unitId)).toEqual(['1.1', '1.2', '1.3', '1.4', '1.5']);
    expect(module01.every(lesson => lesson.sections[0].status === 'content')).toBe(true);
    expect(module01.every(lesson => lesson.sections.some(section => section.kind === 'practice'))).toBe(true);
    expect(module01.every(lesson => lesson.sections.every(section => section.status !== 'coming-soon'))).toBe(true);
  });
  it('lets the learner classify a website term and retry after an incorrect answer', async () => {
    await open('/learn/01/1.1');
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    const question = screen.getByRole('group', { name: /Aplikasi yang kamu gunakan/ });
    fireEvent.click(question.querySelector('input[value="URL"]')!);
    expect(screen.getByText(/Coba lagi/)).toBeTruthy();
    fireEvent.click(question.querySelector('input[value="Browser"]')!);
    expect(screen.getByText(/Tepat. Browser/)).toBeTruthy();
  });
  it('runs the fixed JavaScript demonstration without showing an editor', async () => {
    await open('/learn/01/1.4');
    fireEvent.click(screen.getByRole('tab', { name: 'Latihan' }));
    expect(screen.getByText('Pesan awal: tombol belum ditekan.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Ubah pesan' }));
    expect(screen.getByText('Pesan berubah setelah tombol ditekan.')).toBeTruthy();
    expect(screen.queryByText('Editor HTML')).toBeNull();
  });
  it('shows C1 criteria as tutor assessed and links to the challenge', async () => {
    await open('/modules/01');
    expect(screen.getByRole('heading', { name: c1Checkpoint.title })).toBeTruthy();
    expect(screen.getByText(c1Checkpoint.assessment)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Unit 1.5 untuk latihan checkpoint/ }).getAttribute('href')).toBe('/learn/01/1.5');
  });
  it('requires both HTML changes and both CSS changes in the C1 challenge', async () => {
    const exercise = exercises.find(item => item.id === 'c1-challenge')!;
    const starter = validateExercise(exercise, exercise.starter);
    expect(starter.status).toBe('revision');
    expect(starter.messages).toHaveLength(4);
    const html = '<h1>Judul baru</h1><p>Isi baru.</p>';
    const partial = validateExercise(exercise, { html, css: 'h1 { color: red; font-size: 28px; }' });
    expect(partial.status).toBe('revision');
    expect(partial.messages).toHaveLength(1);
    const passed = validateExercise(exercise, { html, css: 'h1 { color: red; font-size: 2rem; }' });
    expect(passed.status).toBe('passed');
    expect(passed.messages.join(' ')).toContain('Kompetensi tetap perlu diverifikasi tutor');
  });
});
