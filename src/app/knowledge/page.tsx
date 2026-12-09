import type { Metadata } from 'next';
import Link from 'next/link';
import { KNOWLEDGE_TOPICS, KNOWLEDGE_SECTIONS } from '@/content';

export const metadata: Metadata = {
  title: 'Medical knowledge centre',
  description:
    'Understanding Ramsay Hunt syndrome: what it is, early signs, diagnosis, treatments, recovery and the limits of the evidence – at three reading levels.',
};

export default function KnowledgeIndexPage() {
  return (
    <div className="wrap page-header">
      <h1>Medical knowledge centre</h1>
      <p className="summary">
        Carefully researched information about Ramsay Hunt syndrome. Every page offers three
        reading levels – quick explanation, plain English and more detail – plus sources and the
        date it was last reviewed.
      </p>

      {KNOWLEDGE_SECTIONS.map((section) => (
        <section key={section.heading} aria-labelledby={`sec-${section.heading.replace(/\s+/g, '-')}`}>
          <h2 id={`sec-${section.heading.replace(/\s+/g, '-')}`} className="section-title">
            {section.heading}
          </h2>
          <p className="muted content">{section.blurb}</p>
          <div className="grid grid-2">
            {section.slugs
              .map((slug) => KNOWLEDGE_TOPICS.find((t) => t.slug === slug))
              .filter(Boolean)
              .map((topic) => (
                <div className="card" key={topic!.slug}>
                  <h3 className="card__title">
                    <Link href={`/knowledge/${topic!.slug}`}>{topic!.title}</Link>
                  </h3>
                  <p className="card__summary">{topic!.summary}</p>
                </div>
              ))}
          </div>
        </section>
      ))}

      <div className="banner banner--info" style={{ marginTop: '2rem' }}>
        Looking for a specific symptom instead? Browse the{' '}
        <Link href="/symptoms">symptom library</Link>, or use <Link href="/search">search</Link>.
      </div>
    </div>
  );
}
