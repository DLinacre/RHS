import type { Metadata } from 'next';
import Link from 'next/link';
import { getSources } from '@/content';
import { RecoveryTimeline } from '@/components/RecoveryTimeline';

export const metadata: Metadata = {
  title: 'Recovery timeline – what happens and when',
  description:
    'From the virus waking up to the early pain, facial weakness, possible hearing and balance effects, assessment, treatment, rehabilitation and long-term management – stage by stage, with honest expectations at every step.',
  robots: { index: true, follow: true },
};

export default function RecoveryPage() {
  const sources = getSources(['nhs-shingles', 'nice-shingles', 'ninds-bells-palsy', 'pubmed-rhs', 'fpuk']);
  return (
    <div className="wrap page-header">
      <h1>How Ramsay Hunt syndrome unfolds – and recovers</h1>
      <p className="summary">
        Recovery is not a straight line and it is not the same for everyone. This timeline walks
        through the typical stages – from the virus waking up to living well in the long term –
        with honest expectations at each stage. Select a stage to explore it.
      </p>

      <RecoveryTimeline />

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        No matter where you are in this timeline: <strong>treatment works best in the first 72
        hours</strong>. If you think you may be in the early stages now, see{' '}
        <Link href="/urgent">urgent help</Link> or call <strong>111</strong> immediately.
      </div>

      <section aria-labelledby="recovery-sources" style={{ marginTop: '1.5rem' }}>
        <h2 id="recovery-sources" style={{ fontSize: '1.1rem' }}>Sources and review</h2>
        <ul className="source-list small">
          {sources.map((s) => (
            <li key={s.id}>
              <span className="source-org">{s.org}</span>{' '}
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
            </li>
          ))}
        </ul>
        <p className="reviewed">Information reviewed on 9 December 2026 against the sources listed above.</p>
      </section>
    </div>
  );
}
