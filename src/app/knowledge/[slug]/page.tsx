import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { KNOWLEDGE_MAP, KNOWLEDGE_TOPICS } from '@/content';
import { TopicView } from '@/components/TopicView';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return KNOWLEDGE_TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = KNOWLEDGE_MAP[slug];
  if (!topic) return { title: 'Not found' };
  return { title: topic.title, description: topic.summary };
}

export default async function KnowledgeTopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = KNOWLEDGE_MAP[slug];
  if (!topic) notFound();

  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/knowledge">Knowledge centre</Link> › <span>{topic.title}</span>
      </nav>
      <h1>{topic.title}</h1>
      <p className="summary">{topic.summary}</p>
      {topic.urgent && (
        <div className="banner banner--urgent" role="note">
          <strong>Important:</strong> {topic.urgent}
        </div>
      )}
      <TopicView topic={topic} />
      <p style={{ marginTop: '2rem' }}>
        <Link href="/knowledge">↩ All knowledge topics</Link>
      </p>
    </div>
  );
}
