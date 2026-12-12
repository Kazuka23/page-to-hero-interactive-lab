import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { Panel } from '../../components/ui';

interface PortfolioDraft {
  purpose: string; audience: string; introduction: string; projects: string; sections: string; visual: string;
  folder: string; repository: string; publicUrl: string; updateSteps: string;
}
const initial: PortfolioDraft = { purpose: '', audience: '', introduction: '', projects: '', sections: '', visual: '', folder: '', repository: '', publicUrl: '', updateSteps: '' };
const PortfolioContext = createContext<{ draft: PortfolioDraft; update: (key: keyof PortfolioDraft, value: string) => void } | null>(null);

export function PortfolioProvider({ children }: PropsWithChildren) {
  const [draft, setDraft] = useState<PortfolioDraft>(initial);
  const update = (key: keyof PortfolioDraft, value: string) => setDraft(previous => ({ ...previous, [key]: value }));
  return <PortfolioContext.Provider value={{ draft, update }}>{children}</PortfolioContext.Provider>;
}
function usePortfolio() { const value = useContext(PortfolioContext); if (!value) throw new Error('PortfolioProvider missing'); return value; }

const briefFields: readonly { key: keyof PortfolioDraft; label: string; guidance: string }[] = [
  { key: 'purpose', label: 'Tujuan portfolio', guidance: 'Apa yang ingin pengunjung pahami dari situs ini?' },
  { key: 'audience', label: 'Pengunjung yang dituju', guidance: 'Siapa yang akan membaca portfolio ini?' },
  { key: 'introduction', label: 'Perkenalan singkat', guidance: 'Tulis hanya informasi yang benar dan ingin dibagikan.' },
  { key: 'projects', label: 'Karya yang sudah ada', guidance: 'Kosongkan jika belum ada karya; jangan mengarang proyek.' },
  { key: 'sections', label: 'Bagian halaman', guidance: 'Rencanakan Navbar, Hero, About, Projects, Contact, dan Footer.' },
  { key: 'visual', label: 'Arah tampilan', guidance: 'Catat pilihan huruf, warna, jarak, dan referensi yang membantu.' },
];
const handoverFields: readonly { key: keyof PortfolioDraft; label: string; guidance: string }[] = [
  { key: 'folder', label: 'Lokasi folder lokal', guidance: 'Catat lokasi yang dapat kamu temukan kembali.' },
  { key: 'repository', label: 'Alamat repository', guidance: 'Catat alamat repository yang benar.' },
  { key: 'publicUrl', label: 'URL situs publik', guidance: 'Isi setelah tutor memeriksa situs yang terbit.' },
  { key: 'updateSteps', label: 'Langkah memperbarui situs', guidance: 'Tulis urutan edit, simpan, periksa, kirim, dan cek situs publik.' },
];

function Fields({ fields }: { fields: readonly { key: keyof PortfolioDraft; label: string; guidance: string }[] }) {
  const { draft, update } = usePortfolio();
  return <div className="worksheet-fields">{fields.map(field => <label key={field.key} htmlFor={`portfolio-${field.key}`}>
    <strong>{field.label}</strong><span className="muted">{field.guidance}</span>
    <textarea id={`portfolio-${field.key}`} value={draft[field.key]} onChange={event => update(field.key, event.target.value)} rows={3} />
  </label>)}</div>;
}

export function PortfolioBrief() {
  const { draft } = usePortfolio();
  const [copyStatus, setCopyStatus] = useState('');
  const output = briefFields.map(field => `${field.label}: ${draft[field.key].trim() || '(belum diisi)'}`).join('\n');
  async function copy() {
    try { await navigator.clipboard.writeText(output); setCopyStatus('Brief tersalin. Periksa isinya sebelum dibagikan kepada alat AI atau orang lain.'); }
    catch { setCopyStatus('Belum dapat menyalin otomatis. Pilih dan salin teks brief secara manual.'); }
  }
  return <section className="concept-activity" aria-label="Portfolio Brief">
    <h2>Portfolio Brief</h2><p>Rencanakan satu portfolio pribadi. Isi hanya fakta dan karya yang memang ada. Semua jawaban disimpan sementara dalam memori tab ini; muat ulang halaman akan menghapusnya.</p>
    <Fields fields={briefFields} />
    <h3>Ringkasan untuk ditinjau</h3><pre className="worksheet-output">{output}</pre>
    <button type="button" className="worksheet-button" onClick={copy}>Salin Portfolio Brief</button><p role="status">{copyStatus}</p>
    <p className="muted">Menyalin brief tidak berarti tutor telah memverifikasi isinya.</p>
  </section>;
}

export function PortfolioPage() {
  return <><p className="eyebrow">WORKSHEET · SATU PORTFOLIO PRIBADI</p><h1>Portfolio</h1>
    <p className="intro">Gunakan halaman ini untuk merencanakan isi dan mencatat cara merawat portfolio. Tutor memeriksa hasil pada proyek aslimu.</p>
    <Panel><PortfolioBrief /></Panel>
    <Panel><h2>Checklist proyek</h2><p>Gunakan unit terkait untuk langkah rinci. Catatan ini bukan penilaian otomatis.</p><ol className="checkpoint-criteria">
      <li>Brief dan isi portfolio sesuai fakta.</li><li>File HTML, CSS, dan JavaScript biasa tersusun di folder proyek.</li><li>Isi, tautan, gambar, tampilan mobile, dan privasi sudah diperiksa.</li><li>Repository dan situs publik diperiksa bersama tutor.</li><li>Pembaruan setelah publikasi terlihat pada URL publik.</li>
    </ol></Panel>
    <Panel><h2>Catatan serah terima</h2><p>Isi setelah proyek tersedia. Catatan ini hanya berada dalam memori tab dan tidak disimpan setelah muat ulang. Jangan tulis kata sandi atau token.</p><Fields fields={handoverFields} /></Panel>
  </>;
}
