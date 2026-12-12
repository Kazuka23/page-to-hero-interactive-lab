import { units, type Unit } from './curriculum';
import { exercises } from './exercises';
import { m05Lessons } from './m05Lessons';
import { guides } from './guides';

export type SectionKind = 'learn' | 'practice' | 'challenge';
export type LessonBlock = { title?: string; text: string; code?: string; items?: readonly { label: string; detail: string }[] };
export type LessonSection =
  | { kind: 'learn'; status: 'content'; blocks: readonly LessonBlock[] }
  | { kind: 'practice' | 'challenge'; status: 'exercise'; exerciseId: string }
  | { kind: 'practice' | 'challenge'; status: 'guide'; guideId: string }
  | { kind: 'practice'; status: 'worksheet' }
  | { kind: 'practice'; status: 'activity'; activity: 'web-classification' | 'button-demo' | 'portfolio-parts' }
  | { kind: SectionKind; status: 'coming-soon'; message: string };
export interface Lesson { unitId: string; objective: string; sections: readonly LessonSection[] }

const module01Lessons: readonly Lesson[] = [
  { unitId: '1.1', objective: 'Membedakan website, halaman web, browser, dan URL pada contoh sehari-hari.', sections: [
    { kind: 'learn', status: 'content', blocks: [
      { text: 'Website adalah kumpulan halaman web yang saling terhubung. Satu halaman web adalah satu tampilan yang dibuka di browser. Browser adalah aplikasi untuk membuka halaman web. URL adalah alamat untuk menuju halaman tertentu.' },
      { title: 'Perjalanan saat membuka halaman', text: 'Perhatikan peran setiap bagian berikut.', items: [
        { label: 'Browser', detail: 'Aplikasi yang dipakai untuk membuka web.' },
        { label: 'URL', detail: 'Alamat tujuan, misalnya https://contoh.test/tentang.' },
        { label: 'Halaman web', detail: 'Satu halaman “Tentang” yang tampil.' },
        { label: 'Website', detail: 'Kumpulan halaman, termasuk “Beranda” dan “Tentang”.' },
      ] },
      { title: 'Coba jelaskan', text: 'Saat membuka halaman “Tentang”, tunjukkan aplikasi browser, alamat URL, halaman yang sedang tampil, dan website tempat halaman itu berada.' },
    ] },
    { kind: 'practice', status: 'activity', activity: 'web-classification' },
  ] },
  { unitId: '1.2', objective: 'Mengubah judul dan paragraf HTML lalu melihat hasilnya pada pratinjau.', sections: [
    { kind: 'learn', status: 'content', blocks: [
      { text: 'HTML menyusun isi halaman. Tag <h1> menandai judul utama, sedangkan <p> menandai paragraf. Teks di antara tag pembuka dan penutup menjadi isi yang terlihat.' },
      { title: 'Contoh HTML', text: 'Kode ini menampilkan satu judul dan satu paragraf. Ubah teks di dalam tag; pertahankan tanda < dan > agar strukturnya tetap jelas.', code: '<h1>Judul contoh</h1>\n<p>Ini paragraf contoh.</p>' },
      { text: 'Buka Latihan untuk mengganti judul. Lanjutkan ke Tantangan untuk mengganti judul dan paragraf. Gunakan teks contoh yang netral; tidak perlu memasukkan data pribadi.' },
    ] },
    { kind: 'practice', status: 'exercise', exerciseId: '1.2-practice' },
    { kind: 'challenge', status: 'exercise', exerciseId: '1.2-challenge' },
  ] },
  { unitId: '1.3', objective: 'Mengubah warna teks, warna latar, dan ukuran judul dengan CSS.', sections: [
    { kind: 'learn', status: 'content', blocks: [
      { text: 'CSS mengatur tampilan elemen HTML. Selector memilih elemen; deklarasi di dalam { } menentukan sifat tampilannya. color mengubah warna teks, background-color mengubah warna latar, dan font-size mengubah ukuran teks.' },
      { title: 'Contoh CSS', text: 'Aturan body memengaruhi latar halaman. Aturan h1 memengaruhi judul utama. Setiap deklarasi diakhiri titik koma.', code: 'body { background-color: #ffffff; }\nh1 { color: #1d4ed8; font-size: 28px; }' },
      { text: 'Pada Latihan, ganti warna teks judul. Pada Tantangan, ganti warna latar dan ukuran judul. Bandingkan tampilan sebelum dan sesudah.' },
    ] },
    { kind: 'practice', status: 'exercise', exerciseId: '1.3-practice' },
    { kind: 'challenge', status: 'exercise', exerciseId: '1.3-challenge' },
  ] },
  { unitId: '1.4', objective: 'Menjelaskan bahwa JavaScript dapat merespons tindakan pengguna pada halaman.', sections: [
    { kind: 'learn', status: 'content', blocks: [
      { text: 'HTML menyediakan tombol, CSS mengatur tampilannya, dan JavaScript dapat menentukan apa yang terjadi ketika tombol ditekan. Contoh berikut sudah dibuat sebelumnya; kamu cukup mengamati interaksinya.' },
      { title: 'Sebelum dan sesudah klik', text: 'Sebelum tombol ditekan, pesannya belum berubah. Setelah ditekan, pesan berganti. Perubahan akibat tindakan pengguna adalah contoh interaksi.' },
      { text: 'Buka Latihan, tekan tombol, lalu jelaskan kepada tutor: bagian mana yang menjadi tombol, apa tindakannya, dan apa hasilnya. Tidak ada kode JavaScript yang perlu ditulis di unit ini.' },
    ] },
    { kind: 'practice', status: 'activity', activity: 'button-demo' },
  ] },
  { unitId: '1.5', objective: 'Mengenali Navbar, Hero, About, Projects, Contact, dan Footer pada portfolio sederhana.', sections: [
    { kind: 'learn', status: 'content', blocks: [
      { text: 'Portfolio pribadi membantu pengunjung mengenal seseorang dan melihat karya yang benar-benar dimilikinya. Isi portfolio harus sesuai fakta; contoh di sini hanya penanda tempat.' },
      { title: 'Urutan bagian portfolio sederhana', text: 'Lihat fungsi setiap bagian dari atas ke bawah.', items: [
        { label: 'Navbar', detail: 'Menu untuk berpindah ke bagian halaman.' },
        { label: 'Hero', detail: 'Pembuka singkat yang menjelaskan tujuan halaman.' },
        { label: 'About', detail: 'Perkenalan singkat yang ditulis sesuai kenyataan.' },
        { label: 'Projects', detail: 'Daftar karya nyata; boleh kosong sampai ada karya.' },
        { label: 'Contact', detail: 'Cara menghubungi yang dipilih dengan sadar.' },
        { label: 'Footer', detail: 'Bagian penutup di bawah halaman.' },
      ] },
      { title: 'Contoh susunan', text: 'Bayangkan halaman dengan menu di atas, judul pembuka, perkenalan, daftar karya, cara menghubungi, lalu penutup. Identifikasi tiap bagian tanpa mengarang isi pribadi.' },
    ] },
    { kind: 'practice', status: 'activity', activity: 'portfolio-parts' },
    { kind: 'challenge', status: 'exercise', exerciseId: 'c1-challenge' },
  ] },
];
export const lessons: readonly Lesson[] = [...module01Lessons, ...m05Lessons];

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
      if (section.status === 'content' && (!section.blocks.length || section.blocks.some(block => !block.text.trim() || (block.items && !block.items.length)))) throw new Error(`Empty content: ${lesson.unitId}`);
      if (section.status === 'coming-soon' && !section.message.trim()) throw new Error(`Empty section: ${lesson.unitId}`);
      if (section.status === 'exercise' && !exercises.some(exercise => exercise.id === section.exerciseId && exercise.unitId === lesson.unitId && exercise.section === section.kind)) throw new Error(`Invalid exercise section: ${lesson.unitId}`);
      if (section.status === 'guide' && !guides.some(guide => guide.id === section.guideId && guide.unitId === lesson.unitId && guide.section === section.kind)) throw new Error(`Invalid guide section: ${lesson.unitId}`);
      if (section.status === 'worksheet' && lesson.unitId !== '3.1') throw new Error(`Invalid worksheet: ${lesson.unitId}`);
    }
  }
  if (lessons.length !== 27 || !units.every(unit => ids.has(unit.id))) throw new Error('Curriculum lessons incomplete');
}
validateLessons();
