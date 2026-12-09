import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PATHWAYS, PATHWAY_MAP, resolveRef } from '@/content';
import { Quiz } from '@/components/Quiz';
import { PathwayProgress } from '@/components/PathwayProgress';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PATHWAYS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pathway = PATHWAY_MAP[slug];
  if (!pathway) return { title: 'Not found' };
  return { title: pathway.title.replace(/\.$/, ''), description: pathway.blurb };
}

function stepHref(pathwaySlug: string, stepSlug: string): string {
  return `/pathways/${pathwaySlug}/${stepSlug}`;
}

export default async function PathwayPage({ params }: Props) {
  const { slug } = await params;
  const pathway = PATHWAY_MAP[slug];
  if (!pathway) notFound();

  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/">Home</Link> › <span>Pathway</span>
      </nav>
      <h1>{pathway.title}</h1>
      <p className="summary">{pathway.blurb}</p>

      <PathwayProgress pathwaySlug={pathway.slug} totalSteps={pathway.steps.length} />

      <h2 className="section-title">Your steps</h2>
      <ol className="step-list">
        {pathway.steps.map((step, idx) => (
          <li key={step.slug} className="step-item">
            <Link href={stepHref(pathway.slug, step.slug)}>
              <span className="step-item__num" aria-hidden="true">
                {idx + 1}
              </span>
              <span>
                <span className="step-item__title">{step.title}</span>
                <span className="step-item__blurb">{step.blurb}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <Quiz questions={pathway.quiz} pathwaySlug={pathway.slug} />

      <div className="btn-row" style={{ marginTop: '1.5rem' }}>
        <Link className="btn btn--secondary" href="/">
          ↩ Return to the main menu
        </Link>
        <Link className="btn btn--secondary" href="/tools">
          Open personal tools
        </Link>
      </div>

      <p className="small muted" style={{ marginTop: '1.5rem' }}>
        Your progress on this pathway is saved on this device only – see{' '}
        <Link href="/privacy">privacy and your data</Link>.
      </p>
    </div>
  );
}
