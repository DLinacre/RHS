import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FAMILY_MAP, FAMILY_TOPICS } from '@/content';
import { TopicView } from '@/components/TopicView';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FAMILY_TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = FAMILY_MAP[slug];
  if (!topic) return { title: 'Not found' };
  return { title: topic.title, description: topic.summary };
}

export default async function FamilyPage({ params }: Props) {
  const { slug } = await params;
  const topic = FAMILY_MAP[slug];
  if (!topic) notFound();

  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/family">Family and carers</Link> › <span>{topic.title}</span>
      </nav>
      <h1>{topic.title}</h1>
      <p className="summary">{topic.summary}</p>
      <TopicView topic={topic} />
      <p style={{ marginTop: '2rem' }}>
        <Link href="/family">↩ All family and carer pages</Link>
      </p>
    </div>
  );
}
