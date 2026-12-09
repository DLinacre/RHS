import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { KNOWLEDGE_MAP, PATHWAYS, PATHWAY_MAP, SYMPTOM_MAP, BENEFITS_MAP, FAMILY_MAP, GUIDE_MAP, resolveRef, type Topic } from '@/content';
import { TopicView } from '@/components/TopicView';
import { StepMarker } from '@/components/StepMarker';

interface Props {
  params: Promise<{ slug: string; step: string }>;
}

export function generateStaticParams() {
  return PATHWAYS.flatMap((p) => p.steps.map((s) => ({ slug: p.slug, step: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, step } = await params;
  const pathway = PATHWAY_MAP[slug];
  const s = pathway?.steps.find((x) => x.slug === step);
  if (!s) return { title: 'Not found' };
  return { title: `${s.title} – ${pathway!.title.replace(/\.$/, '')}`, description: s.blurb };
}

function findTopic(ref: string): Topic | null {
  return (
    KNOWLEDGE_MAP[ref] ??
    SYMPTOM_MAP[ref] ??
    GUIDE_MAP[ref] ??
    BENEFITS_MAP[ref] ??
    FAMILY_MAP[ref] ??
    null
  );
}

export default async function PathwayStepPage({ params }: Props) {
  const { slug, step } = await params;
  const pathway = PATHWAY_MAP[slug];
  if (!pathway) notFound();
  const stepDef = pathway.steps.find((s) => s.slug === step);
  if (!stepDef) notFound();

  const topic = stepDef.topic ?? (stepDef.ref ? findTopic(stepDef.ref) : null);
  const resolved = stepDef.ref ? resolveRef(stepDef.ref) : null;

  const stepIndex = pathway.steps.findIndex((s) => s.slug === step);
  const nextStep = pathway.steps[stepIndex + 1];
  const prevStep = pathway.steps[stepIndex - 1];

  return (
    <div className="wrap page-header">
      <StepMarker pathwaySlug={pathway.slug} stepSlug={stepDef.slug} />
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/">Home</Link> ›{' '}
        <Link href={`/pathways/${pathway.slug}`}>{pathway.title}</Link> ›{' '}
        <span>{stepDef.title}</span>
      </nav>
      <p className="small muted">
        Step {stepIndex + 1} of {pathway.steps.length}
      </p>
      <h1>{stepDef.title}</h1>
      <p className="summary">{stepDef.blurb}</p>

      {topic ? (
        <TopicView topic={topic} />
      ) : resolved ? (
        <div className="card">
          <h2 style={{ fontSize: '1.1rem' }}>This step continues elsewhere</h2>
          <p>
            This step is covered in detail at{' '}
            <Link href={resolved.url}>
              <strong>{resolved.title}</strong>
            </Link>
            .
          </p>
          <a className="btn" href={resolved.url}>
            Open {resolved.title}
          </a>
        </div>
      ) : (
        <div className="empty-state">
          <p>This step’s content is not available yet.</p>
        </div>
      )}

      <nav aria-label="Step navigation" className="btn-row" style={{ marginTop: '2rem' }}>
        {prevStep ? (
          <Link className="btn btn--secondary" href={`/pathways/${pathway.slug}/${prevStep.slug}`}>
            ← Previous: {prevStep.title}
          </Link>
        ) : (
          <Link className="btn btn--secondary" href={`/pathways/${pathway.slug}`}>
            ← Back to all steps
          </Link>
        )}
        {nextStep ? (
          <Link className="btn" href={`/pathways/${pathway.slug}/${nextStep.slug}`}>
            Next: {nextStep.title} →
          </Link>
        ) : (
          <Link className="btn" href={`/pathways/${pathway.slug}`}>
            Finish: back to pathway overview
          </Link>
        )}
      </nav>

      <p style={{ marginTop: '1.2rem' }}>
        <Link href="/">↩ Return to the main menu</Link>
      </p>
    </div>
  );
}
