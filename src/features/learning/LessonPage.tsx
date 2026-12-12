import { useState, type KeyboardEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Panel } from '../../components/ui';
import { units, unitPath } from '../../content/curriculum';
import { adjacentUnits, lessonFor, type Lesson, type SectionKind } from '../../content/lessons';
import { exercises } from '../../content/exercises';
import { Playground } from '../playground/Playground';
import { NotFound } from './Pages';

const labels: Record<SectionKind, string> = { learn: 'Pelajari', practice: 'Latihan', challenge: 'Tantangan' };

function LessonReader({ lesson }: { lesson: Lesson }) {
  const [active, setActive] = useState<SectionKind>('learn');
  const tabIds = lesson.sections.map(section => section.kind);
  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, kind: SectionKind) {
    const current = tabIds.indexOf(kind);
    const next = event.key === 'ArrowRight' ? (current + 1) % tabIds.length :
      event.key === 'ArrowLeft' ? (current - 1 + tabIds.length) % tabIds.length :
      event.key === 'Home' ? 0 : event.key === 'End' ? tabIds.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault();
    const nextKind = tabIds[next];
    setActive(nextKind);
    document.getElementById(`tab-${lesson.unitId}-${nextKind}`)?.focus();
  }
  return <Panel>
    <div className="lesson-tabs" role="tablist" aria-label="Bagian unit">
      {lesson.sections.map(item => <button key={item.kind} id={`tab-${lesson.unitId}-${item.kind}`} type="button" role="tab" aria-selected={active === item.kind} aria-controls={`panel-${lesson.unitId}-${item.kind}`} tabIndex={active === item.kind ? 0 : -1} onClick={() => setActive(item.kind)} onKeyDown={event => onTabKey(event, item.kind)}>{labels[item.kind]}</button>)}
    </div>
    {lesson.sections.map(section => <div key={section.kind} id={`panel-${lesson.unitId}-${section.kind}`} role="tabpanel" aria-labelledby={`tab-${lesson.unitId}-${section.kind}`} tabIndex={0} hidden={active !== section.kind}>
      {section.status === 'exercise' ? active === section.kind && <Playground exercise={exercises.find(item => item.id === section.exerciseId)!} /> : <>
        <h2>{labels[section.kind]} · Belum tersedia</h2>
        <p>{section.message}</p>
        <p className="muted">Materi dan aktivitas lengkap menunggu milestone berikutnya. Belum ada latihan atau penilaian pada halaman ini.</p>
      </>}
    </div>)}
  </Panel>;
}

export function LessonPage() {
  const { moduleId, unitId } = useParams();
  const unit = units.find(item => item.moduleId === moduleId && item.id === unitId);
  if (!unit) return <NotFound />;
  const lesson = lessonFor(unit.id);
  const { previous, next } = adjacentUnits(unit.id);
  return <>
    <Link to={`/modules/${unit.moduleId}`}>← Modul {unit.moduleId}</Link>
    <p className="eyebrow section">Modul {unit.moduleId} · Unit {unit.id}</p>
    <h1>{unit.title}</h1>
    {lesson ? <><p className="intro">Tujuan: {lesson.objective}</p><LessonReader key={unit.id} lesson={lesson} /></> :
      <Panel><h2>Materi belum tersedia</h2><p>Unit ini tercantum dalam kurikulum. Tujuan, materi, dan aktivitas akan ditambahkan pada milestone berikutnya.</p></Panel>}
    <nav className="lesson-pagination" aria-label="Navigasi unit">
      {previous ? <Link to={unitPath(previous)}>← Sebelumnya: {previous.id} · {previous.title}</Link> : <span className="muted">Unit pertama</span>}
      {next ? <Link to={unitPath(next)}>Berikutnya: {next.id} · {next.title} →</Link> : <span className="muted">Unit terakhir</span>}
    </nav>
  </>;
}
