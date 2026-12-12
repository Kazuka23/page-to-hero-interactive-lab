import { Panel } from '../../components/ui';
import { glossary, referenceLinks } from '../../content/resources';

export function ResourcesPage() {
  return <><p className="eyebrow">SUMBER BELAJAR</p><h1>Referensi</h1>
    <p className="intro">Gunakan daftar ini saat menemui istilah baru atau ketika langkah layanan luar berubah. Tutor membantu memilih petunjuk yang sesuai.</p>
    <Panel><h2>Glosarium ringkas</h2><dl className="glossary">{glossary.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.meaning}</dd></div>)}</dl></Panel>
    <Panel><h2>Dokumentasi resmi</h2><ul className="reference-list">{referenceLinks.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.label} (buka tab baru)</a><p>{item.note}</p></li>)}</ul>
      <p className="muted">Menu dan kebijakan layanan luar dapat berubah. Periksa dokumentasi ini bersama tutor saat praktik.</p></Panel>
  </>;
}
