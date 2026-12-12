import { useState, type KeyboardEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Panel } from '../../components/ui';
import { units, unitPath } from '../../content/curriculum';
import { adjacentUnits, lessonFor, type Lesson, type LessonBlock, type SectionKind } from '../../content/lessons';
import { exercises } from '../../content/exercises';
import { guides } from '../../content/guides';
import { c1Checkpoint } from '../../content/checkpoints';
import { Playground } from '../playground/Playground';
import { PortfolioBrief } from '../portfolio/Portfolio';
import { Activity } from './Activities';
import { Guide } from './Guide';
import { NotFound } from './Pages';
import { motion, useReducedMotion } from 'motion/react';

const labels: Record<SectionKind, string> = { learn: 'Pelajari', practice: 'Latihan', challenge: 'Tantangan' };

function ContentBlock({ block }: { block: LessonBlock }) {
  return <section className={block.title ? 'lesson-example' : 'lesson-copy'}>
    {block.title && <h2>{block.title}</h2>}
    <p>{block.text}</p>
    {block.code && <pre className="lesson-code"><code>{block.code}</code></pre>}
    {block.items && <div className="concept-flow">{block.items.map(item => <div className="concept-item" key={item.label}><strong>{item.label}</strong><span>{item.detail}</span></div>)}</div>}
  </section>;
}

function LessonReader({ lesson }: { lesson: Lesson }) {
  const [active, setActive] = useState<SectionKind>('learn');
  const reduceMotion = useReducedMotion();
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
      {lesson.sections.map(item => <button key={item.kind} id={`tab-${lesson.unitId}-${item.kind}`} type="button" role="tab" aria-selected={active === item.kind} aria-controls={`panel-${lesson.unitId}-${item.kind}`} tabIndex={active === item.kind ? 0 : -1} onClick={() => setActive(item.kind)} onKeyDown={event => onTabKey(event, item.kind)}><span className="tab-label">{labels[item.kind]}</span>{active === item.kind && <motion.span layoutId="lesson-tab-pill" className="tab-pill" transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 34 }} />}</button>)}
    </div>
    {lesson.sections.map(section => <div key={section.kind} id={`panel-${lesson.unitId}-${section.kind}`} role="tabpanel" aria-labelledby={`tab-${lesson.unitId}-${section.kind}`} tabIndex={0} hidden={active !== section.kind}>
      {section.status === 'content' ? <div className="lesson-content">{section.blocks.map((block, index) => <ContentBlock key={index} block={block} />)}</div> :
       section.status === 'activity' ? <Activity type={section.activity} /> :
       section.status === 'guide' ? <Guide guide={guides.find(item => item.id === section.guideId)!} /> :
       section.status === 'worksheet' ? <PortfolioBrief /> :
       section.status === 'exercise' ? active === section.kind && <><Playground exercise={exercises.find(item => item.id === section.exerciseId)!} />{section.exerciseId === 'c1-challenge' && <div className="checkpoint-note"><h2>Penilaian tutor C1</h2><p>{c1Checkpoint.oralPrompt}</p><p>{c1Checkpoint.assessment}</p></div>}</> : <>
        <h2>{labels[section.kind]} · Belum tersedia</h2>
        <p>{section.message}</p>
        <p className="muted">Materi dan aktivitas lengkap menunggu milestone berikutnya.</p>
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
    <div className="lesson-heading"><Link to={`/modules/${unit.moduleId}`}>← Modul {unit.moduleId}</Link>
    <p className="eyebrow section">Modul {unit.moduleId} · Unit {unit.id}</p>
    <h1>{unit.title}</h1>
    {lesson && <p className="intro">Tujuan: {lesson.objective}</p>}</div>
    {lesson ? <LessonReader key={unit.id} lesson={lesson} /> :
      <Panel><h2>Materi belum tersedia</h2><p>Unit ini tercantum dalam kurikulum. Tujuan, materi, dan aktivitas akan ditambahkan pada milestone berikutnya.</p></Panel>}
    <nav className="lesson-pagination" aria-label="Navigasi unit">
      {previous ? <Link to={unitPath(previous)}>← Sebelumnya: {previous.id} · {previous.title}</Link> : <span className="muted">Unit pertama</span>}
      {next ? <Link to={unitPath(next)}>Berikutnya: {next.id} · {next.title} →</Link> : <span className="muted">Unit terakhir</span>}
    </nav>
  </>;
}
