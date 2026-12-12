export interface ChoiceActivity {
  title: string;
  instructions: string;
  options: readonly string[];
  questions: readonly { prompt: string; answer: string; explanation: string }[];
}

export const activities: Record<'web-classification' | 'portfolio-parts', ChoiceActivity> = {
  'web-classification': {
    title: 'Kenali bagian saat membuka web',
    instructions: 'Baca setiap petunjuk lalu pilih istilah yang tepat. Coba jelaskan alasan pilihanmu kepada tutor.',
    options: ['Website', 'Halaman web', 'Browser', 'URL'],
    questions: [
      { prompt: 'Aplikasi yang kamu gunakan untuk membuka halaman di internet.', answer: 'Browser', explanation: 'Browser adalah aplikasi pembuka halaman web.' },
      { prompt: 'Alamat https://contoh.test/tentang yang terlihat pada bilah alamat.', answer: 'URL', explanation: 'URL adalah alamat halaman yang dituju.' },
      { prompt: 'Satu tampilan “Tentang” yang sedang terbuka.', answer: 'Halaman web', explanation: 'Halaman web adalah satu tampilan dalam sebuah website.' },
      { prompt: 'Kumpulan halaman “Beranda” dan “Tentang” yang saling terhubung.', answer: 'Website', explanation: 'Website terdiri dari halaman-halaman web yang saling terhubung.' },
    ],
  },
  'portfolio-parts': {
    title: 'Temukan bagian portfolio',
    instructions: 'Amati susunan contoh, lalu pilih nama bagian sesuai fungsinya.',
    options: ['Navbar', 'Hero', 'About', 'Projects', 'Contact', 'Footer'],
    questions: [
      { prompt: 'Menu untuk berpindah ke bagian lain pada halaman.', answer: 'Navbar', explanation: 'Navbar adalah area navigasi.' },
      { prompt: 'Pembuka yang memperkenalkan tujuan halaman.', answer: 'Hero', explanation: 'Hero adalah bagian pembuka yang paling menonjol.' },
      { prompt: 'Perkenalan singkat yang sesuai fakta.', answer: 'About', explanation: 'About berisi perkenalan.' },
      { prompt: 'Tempat menampilkan karya yang benar-benar ada.', answer: 'Projects', explanation: 'Projects memuat karya atau proyek.' },
      { prompt: 'Cara menghubungi pemilik portfolio.', answer: 'Contact', explanation: 'Contact memuat cara menghubungi.' },
      { prompt: 'Bagian penutup di bawah halaman.', answer: 'Footer', explanation: 'Footer menutup susunan halaman.' },
    ],
  },
};
