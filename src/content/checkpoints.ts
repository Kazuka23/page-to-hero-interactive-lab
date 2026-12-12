export const c1Checkpoint = {
  title: 'Checkpoint C1 · Web Literacy',
  introduction: 'Tutor menilai C1 setelah siswa menjelaskan konsep dan melakukan perubahan dasar secara mandiri. Hasil latihan otomatis hanya bahan diskusi.',
  criteria: [
    'Menjelaskan perbedaan website, halaman web, browser, dan URL dengan contoh sederhana.',
    'Menjelaskan peran HTML, CSS, dan JavaScript pada contoh halaman dan tombol.',
    'Mengubah isi judul dan paragraf HTML tanpa bantuan langkah demi langkah.',
    'Mengubah warna dan ukuran teks melalui CSS serta menunjukkan hasilnya pada pratinjau.',
    'Menunjuk Navbar, Hero, About, Projects, Contact, dan Footer pada susunan portfolio.',
  ],
  oralPrompt: 'Minta siswa menjelaskan: “Apa yang berubah saat HTML diedit? Apa yang berubah saat CSS diedit? Mengapa tombol pada contoh bisa mengubah pesan?”',
  assessment: 'Tutor mencatat bukti dari demonstrasi dan penjelasan lisan di luar aplikasi. C1 hanya dinyatakan tercapai oleh tutor; membuka unit atau meloloskan tantangan tidak otomatis memberikan penguasaan.',
} as const;

export interface Checkpoint { title: string; introduction: string; criteria: readonly string[]; oralPrompt: string; assessment: string; challengeUnitId: string }
export const checkpoints: Record<string, Checkpoint> = {
  '01': { ...c1Checkpoint, challengeUnitId: '1.5' },
  '02': {
    title: 'Checkpoint C2 · Tool Literacy',
    introduction: 'Tutor mengamati pekerjaan pada folder proyek lokal, bukan centang di Lab.',
    criteria: ['Membuka folder proyek yang benar di VS Code.', 'Menemukan dan membuka index.html, style.css, serta script.js.', 'Mengubah satu isi, menyimpan, dan melihat hasilnya di browser.', 'Menjelaskan perbedaan file sumber dan tampilan halaman.'],
    oralPrompt: 'Minta siswa menunjukkan file yang diubah dan menjelaskan cara memastikan browser menampilkan versi terbaru.',
    assessment: 'Tutor memverifikasi demonstrasi langsung. Checklist siswa tidak otomatis menyatakan C2 tercapai.',
    challengeUnitId: '2.5',
  },
  '03': {
    title: 'Checkpoint C3 · AI-Assisted Creation',
    introduction: 'Tutor meninjau brief, prompt, file hasil, dan dua revisi terarah.',
    criteria: ['Portfolio Brief berisi tujuan dan isi yang sesuai fakta.', 'Prompt menyebut isi dan batas HTML/CSS/JavaScript tanpa framework.', 'Versi pertama terbuka dan berfungsi di browser.', 'Siswa menjelaskan sedikitnya dua revisi terarah dan hasil pemeriksaannya.'],
    oralPrompt: 'Tanyakan mengapa hasil AI tertentu diterima, diubah, atau ditolak.',
    assessment: 'Tutor menilai proses dan hasil pada proyek asli. Aplikasi tidak membaca percakapan AI atau memberi C3 otomatis.',
    challengeUnitId: '3.6',
  },
  '04': {
    title: 'Checkpoint C4 · Basic Maintenance',
    introduction: 'Lima tugas perawatan dinilai langsung pada portfolio siswa tanpa AI.',
    criteria: ['Mengubah teks yang benar.', 'Mengganti gambar dan memastikan path serta alt sesuai.', 'Mengubah warna atau tipografi dasar tanpa merusak keterbacaan.', 'Mengubah dan menguji satu tautan.', 'Memperbaiki satu kesalahan path file atau gambar yang disiapkan tutor.'],
    oralPrompt: 'Minta siswa menunjukkan file yang diubah, hasil di browser, serta alasan perbaikan path. Selama lima tugas ini, siswa bekerja tanpa AI.',
    assessment: 'Tutor harus melihat kelima tugas berhasil pada proyek asli tanpa AI. Lolos playground atau mencentang checklist bukan bukti C4.',
    challengeUnitId: '4.6',
  },
  '05': {
    title: 'Checkpoint C5 · Publication & Updates',
    introduction: 'Tutor memeriksa situs publik dan satu pembaruan sesudah publikasi.',
    criteria: ['Repository berisi file portfolio yang benar dan tidak memuat rahasia.', 'URL publik membuka portfolio yang berfungsi.', 'Siswa mengirim perubahan setelah publikasi.', 'Perubahan tersebut terlihat pada URL publik.', 'Siswa dapat menunjukkan folder, repository, URL, dan urutan pembaruan.'],
    oralPrompt: 'Minta siswa menunjukkan isi sebelum dan sesudah pembaruan pada URL publik serta menjelaskan alur memperbaruinya.',
    assessment: 'Tutor memverifikasi URL dan pembaruan nyata. Aplikasi tidak menyatakan C5 tercapai dari checklist.',
    challengeUnitId: '5.5',
  },
};
