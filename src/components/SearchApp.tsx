'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { searchDocs, type SearchDoc } from '@/content';

const TYPE_LABEL: Record<string, string> = {
  knowledge: 'Knowledge centre',
  symptom: 'Symptom',
  guide: 'Practical guide',
  benefit: 'Benefits',
  family: 'Family & carers',
  pathway: 'Pathway',
  page: 'Page',
  glossary: 'Glossary term',
  source: 'Source',
};

function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get('q') ?? '';
  const [query, setQuery] = useState(initial);
  const [submitted, setSubmitted] = useState(initial);

  useEffect(() => {
    setQuery(initial);
    setSubmitted(initial);
  }, [initial]);

  const results = useMemo(() => searchDocs(submitted), [submitted]);

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(query);
          router.replace(`/search?q=${encodeURIComponent(query.trim())}`, { scroll: false });
        }}
        style={{ margin: '1rem 0 1.5rem' }}
      >
        <label className="field__label" htmlFor="search-q">
          Search this site
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            id="search-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. tinnitus, PIP, eye protection…"
            style={{ maxWidth: '26rem' }}
            autoFocus
          />
          <button type="submit" className="btn">
            Search
          </button>
        </div>
      </form>

      {submitted.trim() === '' ? (
        <div className="empty-state">
          <p>
            Type a word or phrase above – for example <em>hearing loss</em>, <em>fatigue</em>,{' '}
            <em>fit note</em> or <em>synkinesis</em>.
          </p>
        </div>
      ) : results.length === 0 ? (
        <div className="empty-state">
          <p>
            No matches for “{submitted}”. Try fewer words, or browse the{' '}
            <Link href="/symptoms">symptom library</Link> and{' '}
            <Link href="/knowledge">knowledge centre</Link>.
          </p>
        </div>
      ) : (
        <div>
          <p className="muted" role="status">
            {results.length} result{results.length === 1 ? '' : 's'} for “{submitted}”
          </p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {results.map((r: SearchDoc) => (
              <li key={`${r.url}-${r.title}`} className="search-result">
                <span className="search-result__type">{TYPE_LABEL[r.type] ?? r.type}</span>
                <h2 style={{ fontSize: '1.05rem', margin: '0.2rem 0' }}>
                  <Link href={r.url}>{r.title}</Link>
                </h2>
                <p className="muted small mb-0">{r.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function SearchApp() {
  return (
    <Suspense fallback={<p className="muted">Loading search…</p>}>
      <SearchResults />
    </Suspense>
  );
}
