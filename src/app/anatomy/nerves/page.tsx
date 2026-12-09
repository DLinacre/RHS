import type { Metadata } from 'next';
import Link from 'next/link';
import { getSources } from '@/content';
import { NerveExplorer } from '@/components/NerveExplorer';

export const metadata: Metadata = {
  title: 'Nerve anatomy – facial and vestibulocochlear nerves',
  description:
    'Follow the facial nerve (CN VII) and the vestibulocochlear nerve (CN VIII) from the brainstem through the internal auditory canal and geniculate ganglion to the face – and see how Ramsay Hunt syndrome inflames them.',
  robots: { index: true, follow: true },
};

export default function NerveAnatomyPage() {
  const sources = getSources(['nhs-shingles', 'ninds-bells-palsy', 'pubmed-rhs', 'fpuk', 'nhs-stroke-symptoms']);
  return (
    <div className="wrap page-header">
      <h1>The nerves behind Ramsay Hunt syndrome</h1>
      <p className="summary">
        Two cranial nerves sit side by side inside a tight bony canal in your skull. When the
        chickenpox virus wakes up in the facial nerve, the neighbouring hearing and balance nerve
        can be caught in the inflammation. Select a structure to explore. Original simplified
        illustration – not to scale.
      </p>

      <NerveExplorer />

      <div className="banner banner--urgent" role="alert" style={{ marginTop: '1.5rem' }}>
        <strong>Brainstem signs are not Ramsay Hunt syndrome.</strong> Double vision, weakness of
        an arm or leg, slurred speech, confusion, or a sudden severe headache with facial weakness
        could be a stroke – call <strong>999</strong> immediately. See{' '}
        <Link href="/urgent">when to get urgent help</Link>.
      </div>

      <div className="banner banner--info" style={{ marginTop: '1rem' }}>
        Wondering what this means for you? Explore the{' '}
        <Link href="/symptoms">symptom library</Link> or take the{' '}
        <Link href="/pathways/understand-what-happened">guided pathway</Link>.
      </div>

      <section aria-labelledby="nerve-sources" style={{ marginTop: '1.5rem' }}>
        <h2 id="nerve-sources" style={{ fontSize: '1.1rem' }}>Sources and review</h2>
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
