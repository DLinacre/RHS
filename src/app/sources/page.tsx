import type { Metadata } from 'next';
import Link from 'next/link';
import { SOURCES } from '@/content';
import { ALL_IMAGE_CREDITS } from '@/content/image-credits';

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

      <section aria-labelledby="img-credits" style={{ marginTop: '1.5rem' }}>
        <h2 id="img-credits" className="section-title">
          Image credits and licences
        </h2>
        <p className="content">
          Anatomical and clinical imagery on this site is either (a) original artwork created for
          this project, or (b) reproduced below under the licence stated, stored locally on this
          site (nothing is hotlinked; your visit is not shared with third-party image hosts).
          Some assets are resized or re-encoded for web delivery; no other changes are made, and
          every credit links to the source where the licence can be checked.
        </p>
        <ul className="source-list content">
          {ALL_IMAGE_CREDITS.map((c) => (
            <li key={c.src} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.src}
                alt=""
                width={72}
                height={72}
                loading="lazy"
                decoding="async"
                style={{ objectFit: 'contain', borderRadius: 'var(--radius-sm)', background: 'var(--surface-2)', flex: '0 0 auto' }}
              />
              <span>
                <span className="source-org">{c.author}</span>
                <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {c.sourceLabel}
                </a>
                <div className="muted">
                  Licence:{' '}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {c.licenseName}
                  </a>
                </div>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Found a problem with a link or a fact? The disclaimer page explains the limits of this
        resource: <Link href="/disclaimer">medical disclaimer</Link>.
      </div>
    </div>
  );
}
