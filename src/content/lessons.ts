import { units, type Unit } from './curriculum';
import { exercises } from './exercises';

export type SectionKind = 'learn' | 'practice' | 'challenge';
export type LessonSection = { kind: SectionKind; status: 'coming-soon'; message: string } | { kind: 'practice' | 'challenge'; status: 'exercise'; exerciseId: string };
export interface Lesson { unitId: string; objective: string; sections: readonly LessonSection[] }

const pending = (kind: SectionKind): LessonSection => ({
  kind, status: 'coming-soon',
  message: kind === 'learn' ? 'Penjelasan dan contoh untuk unit ini belum tersedia.' :
    kind === 'practice' ? 'Latihan untuk unit ini belum tersedia.' : 'Tantangan untuk unit ini belum tersedia.',
});

// M02 skeletons only. Final wording and activities require M04 tutor review.
export const lessons: readonly Lesson[] = [
  { unitId: '1.1', objective: 'Mengenali website, halaman web, browser, dan URL.', sections: [pending('learn')] },
  { unitId: '1.2', objective: 'Mengenali judul dan paragraf dalam HTML.', sections: [pending('learn'), { kind: 'practice', status: 'exercise', exerciseId: '1.2-practice' }, { kind: 'challenge', status: 'exercise', exerciseId: '1.2-challenge' }] },
  { unitId: '1.3', objective: 'Mengenali pengaruh warna dan ukuran teks dalam CSS.', sections: [pending('learn'), { kind: 'practice', status: 'exercise', exerciseId: '1.3-practice' }, { kind: 'challenge', status: 'exercise', exerciseId: '1.3-challenge' }] },
  { unitId: '1.4', objective: 'Mengamati contoh interaksi tombol dengan JavaScript.', sections: [pending('learn')] },
  { unitId: '1.5', objective: 'Mengenali bagian utama sebuah portfolio pribadi.', sections: [pending('learn')] },
];

export const lessonFor = (unitId: string) => lessons.find(lesson => lesson.unitId === unitId);
export function adjacentUnits(unitId: string): { previous?: Unit; next?: Unit } {
  const index = units.findIndex(unit => unit.id === unitId);
  if (index < 0) return {};
  return { previous: units[index - 1], next: units[index + 1] };
}

export function validateLessons() {
  const ids = new Set<string>();
  for (const lesson of lessons) {
    if (ids.has(lesson.unitId) || !units.some(unit => unit.id === lesson.unitId)) throw new Error(`Invalid lesson ID: ${lesson.unitId}`);
    ids.add(lesson.unitId);
    if (!lesson.objective.trim() || !lesson.sections.length || lesson.sections[0].kind !== 'learn') throw new Error(`Incomplete lesson: ${lesson.unitId}`);
    if (new Set(lesson.sections.map(section => section.kind)).size !== lesson.sections.length) throw new Error(`Duplicate section: ${lesson.unitId}`);
    for (const section of lesson.sections) {
      if (section.status === 'coming-soon' && !section.message.trim()) throw new Error(`Empty section: ${lesson.unitId}`);
      if (section.status === 'exercise' && !exercises.some(exercise => exercise.id === section.exerciseId && exercise.unitId === lesson.unitId && exercise.section === section.kind)) throw new Error(`Invalid exercise section: ${lesson.unitId}`);
    }
  }
  if (lessons.length !== 5 || !units.filter(unit => unit.moduleId === '01').every(unit => ids.has(unit.id))) throw new Error('Module 01 skeletons incomplete');
}
validateLessons();
