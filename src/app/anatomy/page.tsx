import type { Metadata } from 'next';
import Link from 'next/link';
import { getSources } from '@/content';
import { IMAGE_CREDITS } from '@/content/image-credits';
import { EarExplorer } from '@/components/EarExplorer';
import { Figure } from '@/components/illustrations/Figure';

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

      <section aria-labelledby="ref-plates" style={{ marginTop: '1.5rem' }}>
        <h2 id="ref-plates" className="section-title">
          Real anatomy references
        </h2>
        <p className="content muted">
          The interactive diagram above is a simplified teaching map. These reference
          illustrations are the real thing – anatomically detailed, properly licensed, and
          credited on the <Link href="/sources">sources page</Link>.
        </p>
        <div className="grid grid-3">
          <Figure
            title="The inner ear, labelled"
            caption="The semicircular canals (anterior, lateral, posterior), utricle, saccule, vestibule, cochlea and the vestibulocochlear nerve – exactly the structures Ramsay Hunt syndrome can inflame."
            kind="detailed"
            credit={IMAGE_CREDITS.innerEarBlausen}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGE_CREDITS.innerEarBlausen.src}
              width={IMAGE_CREDITS.innerEarBlausen.width}
              height={IMAGE_CREDITS.innerEarBlausen.height}
              alt="Detailed labelled illustration of the inner ear: semicircular ducts looping above the utricle and saccule, the vestibule, the spiralled cochlea with its vestibular, cochlear and tympanic ducts, and the vestibulocochlear nerve entering to the right."
              loading="lazy"
              decoding="async"
            />
          </Figure>
          <Figure
            title="The bony labyrinth from above"
            caption="A 1918 public-domain engraving: the cochlea and vestibule seen from above after the roof of the inner ear is removed, showing the spiral turns, lateral semicircular canal and internal acoustic meatus – where the hearing and facial nerves enter the skull."
            kind="detailed"
            credit={IMAGE_CREDITS.gray923}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGE_CREDITS.gray923.src}
              width={IMAGE_CREDITS.gray923.width}
              height={IMAGE_CREDITS.gray923.height}
              alt="Gray's Anatomy engraving of the bony cochlea and vestibule from above: two and a half spiral turns of the cochlea, the vestibular fenestra, vestibule with utricular and saccular fossae, the lateral semicircular canal, and the internal acoustic meatus."
              loading="lazy"
              decoding="async"
            />
          </Figure>
          <Figure
            title="Inside the cochlea"
            caption="A colour cross-section of one cochlear turn: scala vestibuli and scala tympani (perilymph) around the scala media (endolymph), with the organ of Corti sitting on the basilar membrane beneath the tectorial membrane."
            kind="detailed"
            credit={IMAGE_CREDITS.cochleaCrosssection}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGE_CREDITS.cochleaCrosssection.src}
              width={IMAGE_CREDITS.cochleaCrosssection.width}
              height={IMAGE_CREDITS.cochleaCrosssection.height}
              alt="Colour diagram of a cochlear cross-section: scala vestibuli and scala tympani in blue, scala media in green, the organ of Corti in pink with inner and outer hair cells, the tectorial membrane in red above it, the basilar membrane below, the striae vascularis to the side, and cochlear nerve fibres leaving to the left."
              loading="lazy"
              decoding="async"
            />
          </Figure>
        </div>
      </section>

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
