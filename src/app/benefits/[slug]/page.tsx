import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BENEFITS_MAP, BENEFITS_TOPICS } from '@/content';
import { TopicView } from '@/components/TopicView';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BENEFITS_TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = BENEFITS_MAP[slug];
  if (!topic) return { title: 'Not found' };
  return { title: topic.title, description: topic.summary };
}

export default async function BenefitPage({ params }: Props) {
  const { slug } = await params;
  const topic = BENEFITS_MAP[slug];
  if (!topic) notFound();

  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/benefits">UK benefits and support</Link> › <span>{topic.title}</span>
      </nav>
      <h1>{topic.title}</h1>
      <p className="summary">{topic.summary}</p>
      <TopicView topic={topic} />
      <p style={{ marginTop: '2rem' }}>
        <Link href="/benefits">↩ All benefits topics</Link>
      </p>
    </div>
  );
}
