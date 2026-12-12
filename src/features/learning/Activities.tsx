import { useState } from 'react';
import { activities, type ChoiceActivity } from '../../content/activities';

function ChoicePractice({ activity }: { activity: ChoiceActivity }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  return <section className="concept-activity" aria-label={activity.title}>
    <h2>{activity.title}</h2><p>{activity.instructions}</p>
    <div className="choice-grid">{activity.questions.map((question, index) => {
      const chosen = answers[index];
      return <fieldset key={question.prompt} className="choice-question">
        <legend><strong>{index + 1}. {question.prompt}</strong></legend>
        <div className="choice-options">{activity.options.map(option => <label key={option}><input type="radio" name={`${activity.title}-${index}`} value={option} checked={chosen === option} onChange={() => setAnswers(previous => ({ ...previous, [index]: option }))} /> {option}</label>)}</div>
        {chosen && <p className={chosen === question.answer ? 'choice-correct' : 'choice-retry'} role="status">{chosen === question.answer ? 'Tepat. ' : 'Coba lagi. '}{chosen === question.answer ? question.explanation : 'Baca kembali petunjuk dan contoh di bagian Pelajari.'}</p>}
      </fieldset>;
    })}</div>
    <p className="muted">Pilihan ini untuk berlatih; tutor tetap menilai pemahamanmu secara langsung.</p>
  </section>;
}

function ButtonDemo() {
  const [pressed, setPressed] = useState(false);
  return <section className="concept-activity" aria-label="Demo interaksi tombol">
    <h2>Amati interaksi tombol</h2>
    <p>Tombol ini memakai interaksi yang sudah disiapkan. Tekan tombol dan amati perubahan pesan.</p>
    <div className="demo-card"><button type="button" className="primary-action" onClick={() => setPressed(value => !value)}>{pressed ? 'Kembalikan pesan' : 'Ubah pesan'}</button><p role="status">{pressed ? 'Pesan berubah setelah tombol ditekan.' : 'Pesan awal: tombol belum ditekan.'}</p></div>
    <p>Jelaskan kepada tutor: tindakan apa yang kamu lakukan, apa yang berubah, dan apa peran JavaScript pada contoh ini?</p>
  </section>;
}

export function Activity({ type }: { type: 'web-classification' | 'button-demo' | 'portfolio-parts' }) {
  return type === 'button-demo' ? <ButtonDemo /> : <ChoicePractice activity={activities[type]} />;
}
