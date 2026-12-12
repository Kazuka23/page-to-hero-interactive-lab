export const glossary = [
  { term: 'Browser', meaning: 'Aplikasi untuk membuka halaman web.' },
  { term: 'URL', meaning: 'Alamat untuk menuju halaman atau sumber di web.' },
  { term: 'HTML', meaning: 'Bahasa penanda yang menyusun isi halaman.' },
  { term: 'CSS', meaning: 'Aturan yang mengatur tampilan halaman.' },
  { term: 'JavaScript', meaning: 'Bahasa yang dapat menambahkan perilaku atau interaksi.' },
  { term: 'Path relatif', meaning: 'Lokasi file yang dihitung dari file yang sedang memanggilnya.' },
  { term: 'Repository', meaning: 'Tempat menyimpan file proyek dan riwayat perubahannya dengan Git.' },
  { term: 'Deployment', meaning: 'Hasil penerbitan versi situs ke alamat yang dapat dibuka.' },
] as const;

export const referenceLinks = [
  { label: 'Panduan antarmuka VS Code', url: 'https://code.visualstudio.com/docs/editing/getting-started/userinterface', note: 'Explorer, editor, tab, dan panel.' },
  { label: 'Panduan menambahkan proyek lokal ke GitHub', url: 'https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github', note: 'Periksa isi folder sebelum mengunggah repository.' },
  { label: 'Panduan deployment Vercel', url: 'https://vercel.com/docs/deployments', note: 'Periksa alur terbaru bersama tutor sebelum publikasi.' },
] as const;
