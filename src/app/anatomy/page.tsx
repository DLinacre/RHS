import type { Metadata } from 'next';
import Link from 'next/link';
import { getSources } from '@/content';
import { EarExplorer } from '@/components/EarExplorer';

export const metadata: Metadata = {
  title: 'Interactive ear explorer',
  description:
    'An original, interactive schematic of the human ear – outer ear, middle ear, inner ear and the hearing and balance nerves – with simple and detailed explanations and what happens when Ramsay Hunt syndrome affects each structure.',
  robots: { index: true, follow: true },
};

export default function AnatomyPage() {
  const sources = getSources(['nhs-shingles', 'ninds-bells-palsy', 'pubmed-rhs', 'fpuk']);
  return (
    <div className="wrap page-header">
      <h1>Explore the human ear</h1>
      <p className="summary">
        Tap or click any structure – or use the list and keyboard – to learn what it does, in
        simple or detailed language. Switch to <strong>Ramsay Hunt involvement</strong> to see
        which parts are most often affected, and what symptoms follow. Original simplified
        illustration – not to scale.
      </p>

      <EarExplorer />

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Next step: see how the <Link href="/anatomy/nerves">facial and hearing nerves</Link> run
        from the brain to the face – and why Ramsay Hunt syndrome is not just “a facial problem”.
      </div>

      <section aria-labelledby="anatomy-sources" style={{ marginTop: '1.5rem' }}>
        <h2 id="anatomy-sources" style={{ fontSize: '1.1rem' }}>Sources and review</h2>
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
