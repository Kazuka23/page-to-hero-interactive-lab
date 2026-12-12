export type Rule =
  | { kind: 'html-text-changed'; tag: 'h1' | 'p'; feedback: string }
  | { kind: 'css-property-changed'; selector: 'body' | 'h1' | 'p'; property: 'color' | 'background-color' | 'font-size'; feedback: string };

export interface Exercise {
  id: string;
  unitId: string;
  section: 'practice' | 'challenge';
  title: string;
  instructions: string;
  starter: { html: string; css: string };
  rules: readonly Rule[];
}

const htmlStarter = { html: '<h1>Judul awal</h1>\n<p>Paragraf awal.</p>', css: '' };
const cssStarter = { html: '<h1>Judul contoh</h1>\n<p>Paragraf contoh.</p>', css: 'body { background-color: #ffffff; }\nh1 { color: #1d4ed8; font-size: 28px; }' };

// Technical exercise fixtures for M03. Tutor-approved teaching copy and activities belong to M04.
export const exercises: readonly Exercise[] = [
  { id: '1.2-practice', unitId: '1.2', section: 'practice', title: 'Ubah judul HTML', instructions: 'Ubah isi judul utama. Lihat hasilnya di pratinjau, lalu periksa jawaban.', starter: htmlStarter,
    rules: [{ kind: 'html-text-changed', tag: 'h1', feedback: 'Ubah isi <h1> menjadi judul yang tidak kosong.' }] },
  { id: '1.2-challenge', unitId: '1.2', section: 'challenge', title: 'Ubah judul dan paragraf', instructions: 'Ubah isi judul utama dan paragraf. Periksa kedua perubahan.', starter: htmlStarter,
    rules: [{ kind: 'html-text-changed', tag: 'h1', feedback: 'Ubah isi <h1> menjadi judul yang tidak kosong.' }, { kind: 'html-text-changed', tag: 'p', feedback: 'Ubah isi <p> menjadi paragraf yang tidak kosong.' }] },
  { id: '1.3-practice', unitId: '1.3', section: 'practice', title: 'Ubah warna CSS', instructions: 'Ubah warna teks judul melalui CSS. Lihat hasilnya di pratinjau.', starter: cssStarter,
    rules: [{ kind: 'css-property-changed', selector: 'h1', property: 'color', feedback: 'Ubah nilai color pada h1 menjadi warna yang valid.' }] },
  { id: '1.3-challenge', unitId: '1.3', section: 'challenge', title: 'Ubah warna dan ukuran', instructions: 'Ubah warna latar halaman dan ukuran teks judul melalui CSS.', starter: cssStarter,
    rules: [{ kind: 'css-property-changed', selector: 'body', property: 'background-color', feedback: 'Ubah background-color pada body menjadi warna yang valid.' }, { kind: 'css-property-changed', selector: 'h1', property: 'font-size', feedback: 'Ubah font-size pada h1 menjadi ukuran yang valid.' }] },
];

export function validateExercises() {
  const ids = new Set<string>();
  for (const exercise of exercises) {
    if (ids.has(exercise.id) || !exercise.id || !exercise.title || !exercise.instructions || !exercise.rules.length) throw new Error(`Invalid exercise: ${exercise.id}`);
    ids.add(exercise.id);
    if (!['1.2', '1.3'].includes(exercise.unitId) || exercise.starter.html.length === 0) throw new Error(`Invalid exercise unit: ${exercise.id}`);
  }
}
validateExercises();
