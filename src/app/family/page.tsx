import type { Metadata } from 'next';
import Link from 'next/link';
import { FAMILY_TOPICS } from '@/content';

export const metadata: Metadata = {
  title: 'Family, carers and children',
  description:
    'Guidance for people supporting someone with Ramsay Hunt syndrome: what the condition is, invisible symptoms, communication, supporting independence and explaining it to children.',
};

export default function FamilyIndexPage() {
  return (
    <div className="wrap page-header">
      <h1>Family, carers and children</h1>
      <p className="summary">
        If someone you love has Ramsay Hunt syndrome, you may be watching them struggle with
        things other people cannot see. This area explains what is happening and how to help
        without taking over.
      </p>

      <div className="grid grid-2">
        {FAMILY_TOPICS.map((t) => (
          <div className="card" key={t.slug}>
            <h2 className="card__title" style={{ fontSize: '1.05rem' }}>
              <Link href={`/family/${t.slug}`}>{t.title}</Link>
            </h2>
            <p className="card__summary">{t.summary}</p>
          </div>
        ))}
      </div>

      <div className="banner banner--info" style={{ marginTop: '2rem' }}>
        Looking for the medical details yourself? Start with{' '}
        <Link href="/knowledge/what-is-ramsay-hunt-syndrome">what Ramsay Hunt syndrome is</Link>.
      </div>
    </div>
  );
}
