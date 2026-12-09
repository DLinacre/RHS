import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GUIDES, GUIDE_MAP } from '@/content';
import { TopicView } from '@/components/TopicView';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDE_MAP[slug];
  if (!guide) return { title: 'Not found' };
  return { title: guide.title, description: guide.summary };
}

export default async function LivingGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = GUIDE_MAP[slug];
  if (!guide) notFound();

  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/living">Living with long-term symptoms</Link> › <span>{guide.title}</span>
      </nav>
      <h1>{guide.title}</h1>
      <p className="summary">{guide.summary}</p>
      {guide.urgent && (
        <div className="banner banner--urgent" role="note">
          <strong>Urgent:</strong> {guide.urgent}
        </div>
      )}
      <TopicView topic={guide} />
      <p style={{ marginTop: '2rem' }}>
        <Link href="/living">↩ All guides</Link>
      </p>
    </div>
  );
}
