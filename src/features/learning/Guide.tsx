import { useState } from 'react';
import type { Guide as GuideData } from '../../content/guides';

export function Guide({ guide }: { guide: GuideData }) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  return <section className="concept-activity" aria-label={guide.title}>
    <h2>{guide.title}</h2><p>{guide.instructions}</p>
    <p className="muted">Centang hanya sebagai catatan diri selama halaman ini terbuka. Centang tidak memeriksa pekerjaan di luar Lab dan tidak menyimpan atau memberikan kompetensi.</p>
    <ul className="guide-steps">{guide.steps.map((step, index) => <li key={step}>
      <label><input type="checkbox" checked={Boolean(checked[index])} onChange={event => setChecked(previous => ({ ...previous, [index]: event.target.checked }))} /><span>{step}</span></label>
    </li>)}</ul>
    <div className="checkpoint-note"><h3>Verifikasi tutor</h3><p>{guide.tutorEvidence}</p></div>
  </section>;
}
