'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ANATOMY_STRUCTURES, ANATOMY_MAP } from '@/content/anatomy';
import { EarAnatomySvg, type EarViewMode } from './illustrations/EarAnatomySvg';

const GROUP_LABEL: Record<string, string> = {
  outer: 'Outer ear',
  middle: 'Middle ear',
  inner: 'Inner ear',
  nerve: 'Nerves',
};

export function EarExplorer() {
  const [selectedId, setSelectedId] = useState<string>('facial-nerve');
  const [view, setView] = useState<EarViewMode>('normal');
  const [zoom, setZoom] = useState(1);
  const [depth, setDepth] = useState<'simple' | 'advanced'>('simple');

  const selected = ANATOMY_MAP[selectedId];
  const zoomIn = () => setZoom((z) => Math.min(2.5, Math.round((z + 0.25) * 100) / 100));
  const zoomOut = () => setZoom((z) => Math.max(0.75, Math.round((z - 0.25) * 100) / 100));

  return (
    <div className="anatomy-layout">
      <div>
        <div className="anatomy-toolbar" role="toolbar" aria-label="Diagram controls">
          <div className="btn-row" style={{ margin: 0 }}>
            <button type="button" className="btn btn--secondary btn--small" onClick={zoomOut} aria-label="Zoom out">−</button>
            <button type="button" className="btn btn--secondary btn--small" onClick={zoomIn} aria-label="Zoom in">+</button>
            <button type="button" className="btn btn--secondary btn--small" onClick={() => setZoom(1)}>Reset zoom</button>
          </div>
          <div className="btn-row" style={{ margin: 0 }} role="group" aria-label="View mode">
            <button
              type="button"
              className="btn btn--small"
              aria-pressed={view === 'normal'}
              onClick={() => setView('normal')}
            >
              Normal anatomy
            </button>
            <button
              type="button"
              className="btn btn--small"
              aria-pressed={view === 'rhs'}
              onClick={() => setView('rhs')}
            >
              Ramsay Hunt involvement
            </button>
          </div>
        </div>

        <div className="anatomy-art card">
          <EarAnatomySvg
            interactive
            selectedId={selectedId}
            onSelect={setSelectedId}
            view={view}
            zoom={zoom}
          />
          {view === 'rhs' && (
            <p className="banner banner--info small" role="status" style={{ margin: '0.75rem' }}>
              Shaded highlight shows the structures most often affected in Ramsay Hunt syndrome.
              <strong> Not everyone is affected in every structure</strong> – this is a teaching
              illustration of the usual pattern, not a prediction for you.
            </p>
          )}
        </div>
      </div>

      <div>
        {/* Keyboard-friendly structure list */}
        <div className="card" aria-label="Structures">
          <h2 style={{ fontSize: '1.05rem', marginTop: 0 }}>Choose a structure</h2>
          <div className="anatomy-list">
            {(['outer', 'middle', 'inner', 'nerve'] as const).map((group) => (
              <fieldset key={group} className="anatomy-group">
                <legend>{GROUP_LABEL[group]}</legend>
                {ANATOMY_STRUCTURES.filter((s) => s.group === group).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="anatomy-item"
                    aria-pressed={selectedId === s.id}
                    onClick={() => setSelectedId(s.id)}
                  >
                    {s.name}
                    {s.rhs && <span className="anatomy-rhs-dot" title="Often involved in Ramsay Hunt syndrome" aria-hidden="true" />}
                  </button>
                ))}
              </fieldset>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="card anatomy-detail" aria-live="polite" aria-label={`Details for ${selected.name}`}>
            <div className="anatomy-detail__head">
              <h2 style={{ fontSize: '1.3rem', margin: 0 }}>{selected.name}</h2>
              {selected.rhs && <span className="figure__badge figure__badge--detailed">Often affected in RHS</span>}
            </div>

            <div className="btn-row" role="group" aria-label="Explanation depth" style={{ margin: '0.75rem 0' }}>
              <button
                type="button"
                className="btn btn--small btn--secondary"
                aria-pressed={depth === 'simple'}
                onClick={() => setDepth('simple')}
              >
                Simple explanation
              </button>
              <button
                type="button"
                className="btn btn--small btn--secondary"
                aria-pressed={depth === 'advanced'}
                onClick={() => setDepth('advanced')}
              >
                More detail
              </button>
            </div>

            <p>{depth === 'simple' ? selected.simple : selected.advanced}</p>

            {selected.symptoms.length > 0 && (
              <>
                <h3 style={{ fontSize: '1rem' }}>When this structure is affected, people may notice</h3>
                <ul>
                  {selected.symptoms.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </>
            )}
            <p className="small muted" style={{ marginBottom: 0 }}>
              Related reading:{' '}
              <Link href="/anatomy/nerves">nerve pathways</Link> ·{' '}
              <Link href="/symptoms">symptom library</Link> ·{' '}
              <Link href="/knowledge/what-is-ramsay-hunt-syndrome">what Ramsay Hunt syndrome is</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
