import { Link, useParams } from 'react-router-dom';
import { modules, units, unitPath } from '../../content/curriculum';
import { c1Checkpoint } from '../../content/checkpoints';
import { ActionLink, Notice, Panel } from '../../components/ui';

export function ModuleCards() {
  return <div className="grid gap-4 md:grid-cols-2">{modules.map(module => <Panel key={module.id}>
    <p className="eyebrow">Modul {module.id} · {module.unitIds.length} unit</p>
    <h2><Link to={'/modules/' + module.id}>{module.title}</Link></h2><p>{module.description}</p>
    <Link to={'/modules/' + module.id}>Lihat modul →</Link>
  </Panel>)}</div>;
}

export function Dashboard() {
  return <><p className="eyebrow">PAGE TO HERO · INTERACTIVE LAB</p><h1>Satu perjalanan, satu portfolio pribadi.</h1>
    <p className="intro">Pendamping belajar bersama tutor untuk mengenal web, membangun portfolio, dan merawatnya secara mandiri.</p>
    <ActionLink to="/curriculum">Jelajahi kurikulum</ActionLink>
    <div className="section"><Panel><h2>Belajar bersama tutor</h2><p>5 modul · 27 unit · Sesi inti 90 menit</p>
      <p>Jumlah pertemuan fleksibel. Kompetensi C1–C5 dinilai oleh tutor, bukan dari jumlah halaman yang dibuka.</p>
      <p>Target akhir: portfolio dengan HTML, CSS, dan JavaScript serta Basic Maintenance tanpa AI.</p></Panel></div>
    <h2>Peta belajar</h2><ModuleCards /></>;
}

export function Curriculum() {
  return <><h1>Kurikulum</h1><p className="intro">Lima modul menuju satu portfolio pribadi. Semua unit dapat dibuka tanpa urutan terkunci.</p>
    <Notice /><ModuleCards /><h2 className="section">Daftar seluruh unit</h2>
    {modules.map(module => <Panel key={module.id}><h3>{module.id} · {module.title}</h3><UnitList moduleId={module.id} /></Panel>)}</>;
}

function UnitList({ moduleId }: { moduleId: string }) {
  return <ol className="unit-list">{units.filter(unit => unit.moduleId === moduleId).map(unit => <li key={unit.id}>
    <Link to={unitPath(unit)}>{unit.id} · {unit.title}</Link>
    <span className="muted">{unit.status === 'available' ? 'Materi tersedia' : 'Belum diimplementasikan'}</span>
  </li>)}</ol>;
}

export function ModuleOverview() {
  const { moduleId } = useParams();
  const module = modules.find(item => item.id === moduleId);
  if (!module) return <NotFound />;
  return <><Link to="/curriculum">← Kurikulum</Link><p className="eyebrow section">Modul {module.id} · {module.unitIds.length} unit</p>
    <h1>{module.title}</h1><p className="intro">{module.description}</p><Notice />
    <Panel><h2>Unit dalam modul</h2><UnitList moduleId={module.id} /></Panel>
    {module.id === '01' ? <Panel><h2>{c1Checkpoint.title}</h2><p>{c1Checkpoint.introduction}</p>
      <h3>Kriteria yang diamati tutor</h3><ul className="checkpoint-criteria">{c1Checkpoint.criteria.map(criterion => <li key={criterion}>{criterion}</li>)}</ul>
      <h3>Pertanyaan lisan</h3><p>{c1Checkpoint.oralPrompt}</p><p>{c1Checkpoint.assessment}</p>
      <Link to="/learn/01/1.5">Buka Unit 1.5 dan Tantangan C1 →</Link>
    </Panel> : <Panel><h2>Checkpoint {module.competencyId}</h2><p>Penilaian dilakukan oleh tutor. Rincian checkpoint belum diimplementasikan.</p></Panel>}
  </>;
}

export function NotFound() {
  return <><p className="eyebrow">404 · Halaman tidak ditemukan</p><h1>Alamat ini tidak tersedia</h1>
    <p>Periksa alamat modul atau unit, atau pilih kembali dari kurikulum.</p><ActionLink to="/curriculum">Buka kurikulum</ActionLink></>;
}
