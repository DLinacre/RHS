import type { Metadata } from 'next';
import Link from 'next/link';
import { getSources } from '@/content';
import { IMAGE_CREDITS } from '@/content/image-credits';
import { NerveExplorer } from '@/components/NerveExplorer';
import { Figure } from '@/components/illustrations/Figure';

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

      <section aria-labelledby="ref-plates" style={{ marginTop: '1.5rem' }}>
        <h2 id="ref-plates" className="section-title">
          Reference plates
        </h2>
        <p className="content muted">
          Properly licensed reference illustrations of the facial nerve system; both credited on the{' '}
          <Link href="/sources">sources page</Link>.
        </p>
        <div className="grid grid-2">
          <Figure
            title="Plan of the facial and intermediate nerves"
            caption="Gray's Anatomy (1918) plan of the facial nerve system: the geniculate ganglion, greater petrosal nerve, branch to stapedius, chorda tympani, auricular and stylohyoid branches, and the five terminal branches that fan across the face (temporal, zygomatic, buccal, marginal mandibular, cervical)."
            kind="detailed"
            credit={IMAGE_CREDITS.gray788}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGE_CREDITS.gray788.src}
              width={IMAGE_CREDITS.gray788.width}
              height={IMAGE_CREDITS.gray788.height}
              alt="Gray's Anatomy engraving mapping the facial and intermediate nerves: geniculate ganglion with the greater petrosal branch, the branch to the stapedius muscle, chorda tympani, tympanic plexus, sphenopalatine and otic ganglia, and the facial nerve dividing into temporal, malar, infraorbital, buccal, mandibular and cervical branches."
              loading="lazy"
              decoding="async"
            />
          </Figure>
          <Figure
            title="The facial nerve, brain to face"
            caption="Patrick J. Lynch's illustration of cranial nerve VII leaving the pons, turning through the internal auditory canal and facial canal, and branching across the face to the muscles of expression."
            kind="detailed"
            credit={IMAGE_CREDITS.cn7Lynch}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGE_CREDITS.cn7Lynch.src}
              width={IMAGE_CREDITS.cn7Lynch.width}
              height={IMAGE_CREDITS.cn7Lynch.height}
              alt="Side-view illustration of the head showing the facial nerve emerging from the brainstem, passing through the skull, and dividing into branches across the face."
              loading="lazy"
              decoding="async"
            />
          </Figure>
        </div>
      </section>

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
