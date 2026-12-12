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

export const exercises: readonly Exercise[] = [
  { id: '1.2-practice', unitId: '1.2', section: 'practice', title: 'Ubah judul HTML', instructions: 'Ganti teks di antara <h1> dan </h1> dengan judul contoh yang berbeda. Lihat perubahan pada pratinjau, lalu periksa jawaban.', starter: htmlStarter,
    rules: [{ kind: 'html-text-changed', tag: 'h1', feedback: 'Ubah isi <h1> menjadi judul yang tidak kosong.' }] },
  { id: '1.2-challenge', unitId: '1.2', section: 'challenge', title: 'Ubah judul dan paragraf', instructions: 'Ganti teks judul <h1> dan paragraf <p> dengan dua isi baru yang tidak kosong. Tunjukkan kedua perubahan pada pratinjau.', starter: htmlStarter,
    rules: [{ kind: 'html-text-changed', tag: 'h1', feedback: 'Ubah isi <h1> menjadi judul yang tidak kosong.' }, { kind: 'html-text-changed', tag: 'p', feedback: 'Ubah isi <p> menjadi paragraf yang tidak kosong.' }] },
  { id: '1.3-practice', unitId: '1.3', section: 'practice', title: 'Ubah warna CSS', instructions: 'Buka file CSS. Ganti nilai color pada h1 dengan warna lain yang valid, lalu lihat hasilnya pada pratinjau.', starter: cssStarter,
    rules: [{ kind: 'css-property-changed', selector: 'h1', property: 'color', feedback: 'Ubah nilai color pada h1 menjadi warna yang valid.' }] },
  { id: '1.3-challenge', unitId: '1.3', section: 'challenge', title: 'Ubah warna dan ukuran', instructions: 'Buka file CSS. Ganti background-color pada body dan font-size pada h1 dengan nilai valid yang berbeda dari nilai awal. Periksa hasilnya pada pratinjau.', starter: cssStarter,
    rules: [{ kind: 'css-property-changed', selector: 'body', property: 'background-color', feedback: 'Ubah background-color pada body menjadi warna yang valid.' }, { kind: 'css-property-changed', selector: 'h1', property: 'font-size', feedback: 'Ubah font-size pada h1 menjadi ukuran yang valid.' }] },
  { id: 'c1-challenge', unitId: '1.5', section: 'challenge', title: 'Tantangan C1: ubah isi dan tampilan', instructions: 'Tanpa menyalin contoh, ganti judul <h1> dan paragraf <p> dengan teks netral baru. Lalu buka CSS, ubah warna teks judul serta ukuran judul. Tunjukkan hasilnya dan jelaskan perubahan kepada tutor.', starter: { html: '<h1>Judul awal</h1>\n<p>Paragraf awal.</p>', css: 'h1 { color: #1d4ed8; font-size: 28px; }' },
    rules: [
      { kind: 'html-text-changed', tag: 'h1', feedback: 'Ganti isi <h1> dengan judul baru yang tidak kosong.' },
      { kind: 'html-text-changed', tag: 'p', feedback: 'Ganti isi <p> dengan paragraf baru yang tidak kosong.' },
      { kind: 'css-property-changed', selector: 'h1', property: 'color', feedback: 'Ubah color pada h1 menjadi warna valid yang berbeda dari awal.' },
      { kind: 'css-property-changed', selector: 'h1', property: 'font-size', feedback: 'Ubah font-size pada h1 menjadi ukuran valid yang berbeda dari awal.' },
    ] },
  { id: '4.2-practice', unitId: '4.2', section: 'practice', title: 'Latihan mengubah konten', instructions: 'Ganti judul dan paragraf contoh dengan teks netral yang berbeda. Periksa hasilnya, lalu ulangi langkah pada portfolio asli tanpa AI bersama tutor.', starter: htmlStarter,
    rules: [
      { kind: 'html-text-changed', tag: 'h1', feedback: 'Ganti isi judul <h1> dengan teks yang tidak kosong.' },
      { kind: 'html-text-changed', tag: 'p', feedback: 'Ganti isi paragraf <p> dengan teks yang tidak kosong.' },
    ] },
  { id: '4.4-practice', unitId: '4.4', section: 'practice', title: 'Latihan mengubah CSS', instructions: 'Buka CSS dan ubah warna serta ukuran judul dari nilai awal. Periksa hasilnya, lalu lakukan perubahan pada portfolio asli tanpa AI bersama tutor.', starter: cssStarter,
    rules: [
      { kind: 'css-property-changed', selector: 'h1', property: 'color', feedback: 'Ganti warna teks h1 dengan nilai valid yang berbeda.' },
      { kind: 'css-property-changed', selector: 'h1', property: 'font-size', feedback: 'Ganti ukuran teks h1 dengan nilai valid yang berbeda.' },
    ] },
];

export function validateExercises() {
  const ids = new Set<string>();
  for (const exercise of exercises) {
    if (ids.has(exercise.id) || !exercise.id || !exercise.title || !exercise.instructions || !exercise.rules.length) throw new Error(`Invalid exercise: ${exercise.id}`);
    ids.add(exercise.id);
    if (!['1.2', '1.3', '1.5', '4.2', '4.4'].includes(exercise.unitId) || exercise.starter.html.length === 0) throw new Error(`Invalid exercise unit: ${exercise.id}`);
  }
}
validateExercises();
