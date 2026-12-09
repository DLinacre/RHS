import type { Metadata } from 'next';
import Link from 'next/link';
import { GLOSSARY } from '@/content';

export const metadata: Metadata = {
  title: 'Glossary of medical terms',
  description: 'Plain-English definitions of the medical terms used on this site, from antiviral to vertigo.',
};

export default function GlossaryPage() {
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="wrap page-header">
      <h1>Glossary</h1>
      <p className="summary">
        Plain-English definitions of the terms used across this site. Terms shown with a dotted
        underline in the text link here.
      </p>
      <div className="content">
        {sorted.map((g) => (
          <section key={g.slug} id={g.slug} style={{ scrollMarginTop: '5rem', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>{g.term}</h2>
            <p className="mb-0">{g.definition}</p>
          </section>
        ))}
      </div>
      <p style={{ marginTop: '1.5rem' }}>
        <Link href="/">↩ Return to the main menu</Link>
      </p>
    </div>
  );
}
