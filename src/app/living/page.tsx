import type { Metadata } from 'next';
import Link from 'next/link';
import { GUIDES, GUIDE_MAP, LIVING_SECTIONS } from '@/content';

export const metadata: Metadata = {
  title: 'Living with long-term symptoms',
  description:
    'Practical everyday guidance for living with long-term effects of Ramsay Hunt syndrome: hearing, tinnitus, balance, facial weakness, fatigue, pain, independence and mental wellbeing.',
};

export default function LivingIndexPage() {
  return (
    <div className="wrap page-header">
      <h1>Living with long-term symptoms</h1>
      <p className="summary">
        When the acute illness is over, the questions become practical: how do I work, sleep,
        travel, eat, keep safe and stay myself? These guides focus on realistic everyday
        solutions – and on the honest limits of devices, treatments and advice.
      </p>

      {LIVING_SECTIONS.map((section) => {
        const guides = GUIDES.filter((g) => section.categories.includes(g.category));
        if (guides.length === 0) return null;
        return (
          <section key={section.heading} aria-labelledby={`live-${section.heading.replace(/\s+/g, '-')}`}>
            <h2 id={`live-${section.heading.replace(/\s+/g, '-')}`} className="section-title">
              {section.heading}
            </h2>
            <p className="muted content">{section.blurb}</p>
            <div className="grid grid-2">
              {guides.map((g) => (
                <div className="card" key={g.slug}>
                  <h3 className="card__title">
                    <Link href={`/living/${g.slug}`}>{g.title}</Link>
                  </h3>
                  <p className="card__summary">{g.summary}</p>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <div className="banner banner--info" style={{ marginTop: '2rem' }}>
        For the science behind these experiences, see the{' '}
        <Link href="/knowledge">knowledge centre</Link>. For emotional support routes, see{' '}
        <Link href="/living/mental-wellbeing">mental wellbeing</Link>.
      </div>
      <p className="small muted">Guides available: {GUIDES.length}. Checked against: {GUIDES.length} entries.</p>
    </div>
  );
}
