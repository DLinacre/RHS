import type { Metadata } from 'next';
import Link from 'next/link';
import { getSources } from '@/content';
import { DayInLife } from '@/components/DayInLife';

export const metadata: Metadata = {
  title: 'A day living with Ramsay Hunt syndrome',
  description:
    'Ten everyday situations – waking with tinnitus, noisy conversations, TV, concentration, balance, household jobs, facial weakness, explaining invisible illness, appointments and work – and the hidden effort behind each.',
  robots: { index: true, follow: true },
};

export default function DayInLifePage() {
  const sources = getSources(['nhs-shingles', 'fpuk', 'bta', 'rnid', 'nhs-fatigue']);
  return (
    <div className="wrap page-header">
      <h1>A day living with Ramsay Hunt syndrome</h1>
      <p className="summary">
        Ten ordinary situations, chosen with patients’ experiences in mind. Each shows the
        <strong> hidden effort</strong> – the part other people cannot see – and the practical
        things that genuinely help. Nobody experiences all of these; some people experience none
        of them severely. Select a situation to explore it.
      </p>

      <DayInLife />

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        If you recognise yourself here, you are not alone – and help exists. Read{' '}
        <Link href="/living">living with long-term symptoms</Link>, explore the{' '}
        <Link href="/tools">personal health tools</Link>, or talk to your GP about what is hardest.
      </div>

      <section aria-labelledby="day-sources" style={{ marginTop: '1.5rem' }}>
        <h2 id="day-sources" style={{ fontSize: '1.1rem' }}>Sources and review</h2>
        <ul className="source-list small">
          {sources.map((s) => (
            <li key={s.id}>
              <span className="source-org">{s.org}</span>{' '}
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
            </li>
          ))}
        </ul>
        <p className="reviewed">Scenarios reviewed on 9 December 2026 against patient-support and clinical guidance listed above.</p>
      </section>
    </div>
  );
}
