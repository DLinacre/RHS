import type { Metadata } from 'next';
import Link from 'next/link';
import { SYMPTOMS } from '@/content';

export const metadata: Metadata = {
  title: 'Symptom library',
  description:
    'Every major symptom of Ramsay Hunt syndrome explained: what it means, why it happens, everyday effects, support options and when it needs urgent assessment.',
};

export default function SymptomsIndexPage() {
  return (
    <div className="wrap page-header">
      <h1>Symptom library</h1>
      <p className="summary">
        Twenty-four symptoms, each with the same eight sections so you always know where to find
        what you need: what it means, how it relates to Ramsay Hunt syndrome, what is happening in
        your body, everyday effects, support, professionals, questions for your doctor, and when it
        may need urgent assessment.
      </p>

      <div className="grid grid-2">
        {SYMPTOMS.map((s) => (
          <div className="card" key={s.slug}>
            <h2 className="card__title" style={{ fontSize: '1.05rem' }}>
              <Link href={`/symptoms/${s.slug}`}>{s.title}</Link>
            </h2>
            <p className="card__summary">{s.summary}</p>
          </div>
        ))}
      </div>

      <div className="banner banner--info" style={{ marginTop: '2rem' }}>
        Not sure where to start? Try <Link href="/search">search</Link>, or read{' '}
        <Link href="/knowledge/early-signs">early symptoms and what to look for</Link>.
      </div>
    </div>
  );
}
