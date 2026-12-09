import type { Metadata } from 'next';
import Link from 'next/link';
import { SOURCES } from '@/content';

export const metadata: Metadata = {
  title: 'Sources and research policy',
  description:
    'Every source behind this site – NHS, NICE, GOV.UK, charities and research – plus how medical information here is reviewed.',
};

const KIND_LABEL: Record<string, string> = {
  guidance: 'Official guidance',
  reference: 'Professional reference',
  support: 'Support organisation',
  research: 'Research',
};

export default function SourcesPage() {
  const grouped = [
    { label: 'Official guidance', kinds: ['guidance'] },
    { label: 'Support organisations', kinds: ['support'] },
    { label: 'Professional reference', kinds: ['reference'] },
    { label: 'Research', kinds: ['research'] },
  ];
  return (
    <div className="wrap page-header">
      <h1>Sources and research policy</h1>
      <p className="summary">
        Medical accuracy is a core requirement of this site. Every medical page lists the sources
        it was checked against, and the date of that check. This page collects everything in one
        place.
      </p>

      <section aria-labelledby="policy">
        <h2 id="policy" className="section-title">
          Our research and review policy
        </h2>
        <div className="content">
          <ul>
            <li>
              Information is written from reputable sources: NHS, NICE, GOV.UK, devolved
              administrations, recognised charities (Facial Palsy UK, RNID, British Tinnitus
              Association) and peer-reviewed research.
            </li>
            <li>
              Each medical topic states its sources and a <strong>review date</strong>. Content
              reviewed on <time dateTime="2026-12-09">9 December 2026</time> was checked against
              those sources on that date.
            </li>
            <li>
              Established evidence is distinguished from emerging research, and areas of limited or
              conflicting evidence are named as such. We do not quote recovery rates, success rates
              or statistics that the underlying studies do not support.
            </li>
            <li>
              No research, quotations or statistics on this site are invented. Where evidence is
              uncertain, the text says so plainly.
            </li>
            <li>
              External links point to the original source wherever possible – not to secondary
              summaries of it.
            </li>
            <li>
              Treatment decisions always belong with qualified healthcare professionals who know
              your history. This site never recommends a treatment for an individual.
            </li>
          </ul>
        </div>
      </section>

      {grouped.map((group) => {
        const list = SOURCES.filter((s) => group.kinds.includes(s.kind));
        if (list.length === 0) return null;
        return (
          <section key={group.label} aria-labelledby={`g-${group.label.replace(/\s+/g, '-')}`}>
            <h2 id={`g-${group.label.replace(/\s+/g, '-')}`} className="section-title">
              {group.label}
            </h2>
            <ul className="source-list content">
              {list.map((s) => (
                <li key={s.id}>
                  <span className="source-org">{s.org}</span>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.title}
                  </a>
                  <div className="muted small">
                    {KIND_LABEL[s.kind]}
                    {s.note ? ` · ${s.note}` : ''}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Found a problem with a link or a fact? The disclaimer page explains the limits of this
        resource: <Link href="/disclaimer">medical disclaimer</Link>.
      </div>
    </div>
  );
}
