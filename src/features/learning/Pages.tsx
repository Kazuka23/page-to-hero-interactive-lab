import { Link, useParams } from 'react-router-dom';
import { modules, units, unitPath } from '../../content/curriculum';
import { checkpoints } from '../../content/checkpoints';
import { ActionLink, Panel } from '../../components/ui';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export function ModuleCards() {
  const reduceMotion = useReducedMotion();
  return <div className="module-grid">{modules.map((module, index) => <motion.div key={module.id} className="module-card" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .38, delay: Math.min(index, 4) * .045 }} whileHover={reduceMotion ? undefined : { y: -3 }}><Panel>
    <p className="eyebrow">Modul {module.id} · {module.unitIds.length} unit</p>
    <h2><Link to={'/modules/' + module.id}>{module.title}</Link></h2><p>{module.description}</p>
    <Link className="card-action" to={'/modules/' + module.id}>Lihat modul <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </Panel></motion.div>)}</div>;
}

export function Dashboard() {
  return <><p className="eyebrow">PAGE TO HERO · INTERACTIVE LAB</p><h1>Satu perjalanan, satu portfolio pribadi.</h1>
    <p className="intro">Pendamping belajar bersama tutor untuk mengenal web, membangun portfolio, dan merawatnya secara mandiri.</p>
    <ActionLink to="/curriculum">Jelajahi kurikulum</ActionLink>
    <div className="section"><Panel><h2>Belajar bersama tutor</h2><p>5 modul · 27 unit · Sesi inti 90 menit</p>
      <p>Jumlah pertemuan fleksibel. Kompetensi C1–C5 dinilai oleh tutor, bukan dari jumlah halaman yang dibuka.</p>
      <p>Target akhir: portfolio dengan HTML, CSS, dan JavaScript serta Basic Maintenance tanpa AI.</p></Panel></div>
    <h2 data-word-reveal>Peta belajar</h2><ModuleCards /></>;
}

export function Curriculum() {
  return <><h1>Kurikulum</h1><p className="intro">Lima modul menuju satu portfolio pribadi. Semua unit dapat dibuka tanpa urutan terkunci.</p>
    <ModuleCards /><h2 data-word-reveal className="section">Daftar seluruh unit</h2>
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
    <h1>{module.title}</h1><p className="intro">{module.description}</p>
    <Panel><h2>Unit dalam modul</h2><UnitList moduleId={module.id} /></Panel>
    <Panel><h2>{checkpoints[module.id].title}</h2><p>{checkpoints[module.id].introduction}</p>
      <h3>Kriteria yang diamati tutor</h3><ul className="checkpoint-criteria">{checkpoints[module.id].criteria.map(criterion => <li key={criterion}>{criterion}</li>)}</ul>
      <h3>Pertanyaan lisan</h3><p>{checkpoints[module.id].oralPrompt}</p><p>{checkpoints[module.id].assessment}</p>
      <Link to={`/learn/${module.id}/${checkpoints[module.id].challengeUnitId}`}>Buka Unit {checkpoints[module.id].challengeUnitId} untuk latihan checkpoint →</Link>
    </Panel>
  </>;
}

export function NotFound() {
  return <><p className="eyebrow">404 · Halaman tidak ditemukan</p><h1>Alamat ini tidak tersedia</h1>
    <p>Periksa alamat modul atau unit, atau pilih kembali dari kurikulum.</p><ActionLink to="/curriculum">Buka kurikulum</ActionLink></>;
}
