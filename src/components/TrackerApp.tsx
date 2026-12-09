'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  TRACKER_METRICS,
  deleteEntry,
  entriesToCSV,
  getEntry,
  isSameISODate,
  loadEntries,
  saveEntry,
  summariseWeek,
  todayISODate,
  type TrackerEntry,
  type TrackerRatings,
} from '@/lib/tracker';
import { downloadFile } from '@/lib/storage';

type Draft = Partial<TrackerRatings>;

export function TrackerApp() {
  const [entries, setEntries] = useState<TrackerEntry[]>([]);
  const [ready, setReady] = useState(false);
  const [date, setDate] = useState(todayISODate());
  const [draft, setDraft] = useState<Draft>({});
  const [note, setNote] = useState('');
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [week, setWeek] = useState(0);

  useEffect(() => {
    setEntries(loadEntries());
    setReady(true);
  }, []);

  // Load existing entry when the date changes.
  useEffect(() => {
    if (!ready) return;
    const existing = getEntry(date);
    setDraft(existing?.ratings ?? {});
    setNote(existing?.note ?? '');
    setEditing(Boolean(existing));
    setMessage(null);
  }, [date, ready]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.date.includes(q) ||
        (e.note ?? '').toLowerCase().includes(q) ||
        TRACKER_METRICS.some((m) => {
          const v = e.ratings[m.id];
          return typeof v === 'number' && m.label.toLowerCase().includes(q);
        })
    );
  }, [entries, query]);

  const weekSummary = useMemo(() => summariseWeek(entries, week), [entries, week]);

  const save = () => {
    const entry: TrackerEntry = {
      date,
      ratings: draft,
      note: note.trim() ? note.trim() : undefined,
      updatedAt: new Date().toISOString(),
    };
    if (saveEntry(entry)) {
      setEntries(loadEntries());
      setEditing(true);
      setMessage(`Saved for ${date}.`);
    } else {
      setMessage('Could not save — your browser may be blocking local storage.');
    }
  };

  const remove = (d: string) => {
    if (window.confirm(`Delete the entry for ${d}?`)) {
      deleteEntry(d);
      setEntries(loadEntries());
      if (d === date) {
        setDraft({});
        setNote('');
        setEditing(false);
      }
      setMessage(`Deleted entry for ${d}.`);
    }
  };

  if (!ready) {
    return <p className="muted">Loading your tracker…</p>;
  }

  return (
    <div>
      <section className="card" aria-labelledby="tracker-form-heading">
        <h2 id="tracker-form-heading" style={{ fontSize: '1.15rem' }}>
          Record a day
        </h2>
        <div className="field">
          <label className="field__label" htmlFor="tracker-date">
            Date
          </label>
          <input
            id="tracker-date"
            type="date"
            value={date}
            max={todayISODate()}
            onChange={(e) => setDate(e.target.value)}
            style={{ maxWidth: '14rem' }}
          />
          <span className="field__hint">
            {isSameISODate(date) ? 'Today.' : 'Past date — you can add or edit any day.'}{' '}
            {editing ? 'An entry exists for this date and will be updated.' : 'No entry yet for this date.'}
          </span>
        </div>

        {TRACKER_METRICS.map((m) => (
          <div className="metric-row" key={m.id}>
            <div>
              <label className="field__label" htmlFor={`metric-${m.id}`} style={{ marginBottom: 0 }}>
                {m.label}
              </label>
              <span className="field__hint" style={{ marginBottom: 0 }}>
                {m.help}
              </span>
            </div>
            <div>
              <input
                id={`metric-${m.id}`}
                type="range"
                min={0}
                max={4}
                step={1}
                value={draft[m.id] ?? 2}
                onChange={(e) => setDraft((d) => ({ ...d, [m.id]: Number(e.target.value) }))}
                aria-valuetext={`${draft[m.id] ?? 2} of 4`}
              />
              <div className="metric-anchors">
                <span>{m.lowLabel}</span>
                <span>{m.highLabel}</span>
              </div>
            </div>
            <div className="metric-row__value" aria-hidden="true">
              {draft[m.id] ?? '—'}
            </div>
          </div>
        ))}
        <p className="small muted">
          Ratings are your own records on a simple 0–4 scale. They are never turned into a
          diagnosis or a clinical score.
        </p>

        <div className="field">
          <label className="field__label" htmlFor="tracker-note">
            Note (optional)
          </label>
          <textarea
            id="tracker-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What happened today? Triggers, good moments, questions for your appointment…"
          />
        </div>

        <div className="btn-row">
          <button type="button" className="btn" onClick={save}>
            {editing ? 'Update this day' : 'Save this day'}
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              setDate(todayISODate());
              setDraft({});
              setNote('');
            }}
          >
            Reset to today
          </button>
        </div>
        {message && (
          <p role="status" style={{ marginTop: '0.75rem' }}>
            {message}
          </p>
        )}
      </section>

      <section className="card" aria-labelledby="tracker-week-heading" style={{ marginTop: '1.2rem' }}>
        <h2 id="tracker-week-heading" style={{ fontSize: '1.15rem' }}>
          Weekly summary
        </h2>
        <div className="btn-row" style={{ marginBottom: '0.75rem' }}>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            onClick={() => setWeek((w) => w - 1)}
            disabled={week <= -4}
          >
            ← Earlier week
          </button>
          <strong>{week === 0 ? 'This week' : week === -1 ? 'Last week' : `${Math.abs(week)} weeks ago`}</strong>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            onClick={() => setWeek((w) => Math.min(0, w + 1))}
            disabled={week >= 0}
          >
            Later week →
          </button>
        </div>
        {weekSummary.days === 0 ? (
          <p className="muted mb-0">No entries in this week yet.</p>
        ) : (
          <>
            <p className="small muted">
              Averages across {weekSummary.days} recorded day{weekSummary.days === 1 ? '' : 's'}
              {weekSummary.overall !== null ? ` · overall ${weekSummary.overall} / 4` : ''} (0 = best,
              4 = worst; sleep quality is scored so higher = worse).
            </p>
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Weekly average</th>
                  </tr>
                </thead>
                <tbody>
                  {TRACKER_METRICS.map((m) => (
                    <tr key={m.id}>
                      <td>{m.label}</td>
                      <td>{weekSummary.averages[m.id] ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <section className="card" aria-labelledby="tracker-history-heading" style={{ marginTop: '1.2rem' }}>
        <h2 id="tracker-history-heading" style={{ fontSize: '1.15rem' }}>
          History
        </h2>
        <div className="field">
          <label className="field__label" htmlFor="tracker-search">
            Search or filter entries
          </label>
          <input
            id="tracker-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Date (2026-12) or words in notes…"
          />
        </div>

        {entries.length === 0 ? (
          <div className="empty-state">
            <p>
              <strong>No data recorded yet.</strong>
            </p>
            <p className="mb-0">
              Your saved days will appear here as soon as you record your first one above.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p className="mb-0">No entries match “{query}”.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Averages of what you rated</th>
                  <th scope="col">Note</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => {
                  const values = TRACKER_METRICS.map((m) => e.ratings[m.id]).filter(
                    (v): v is number => typeof v === 'number'
                  );
                  const avg = values.length
                    ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)
                    : '—';
                  return (
                    <tr key={e.date}>
                      <td>
                        <time dateTime={e.date}>{e.date}</time>
                      </td>
                      <td>{avg} / 4 ({values.length} rated)</td>
                      <td>{e.note ? e.note.slice(0, 80) : <span className="muted">—</span>}</td>
                      <td>
                        <div className="btn-row">
                          <button
                            type="button"
                            className="btn btn--secondary btn--small"
                            onClick={() => {
                              setDate(e.date);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn--danger btn--small"
                            onClick={() => remove(e.date)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="btn-row" style={{ marginTop: '1rem' }}>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            disabled={entries.length === 0}
            onClick={() =>
              downloadFile(
                `rhs-symptom-tracker-${new Date().toISOString().slice(0, 10)}.csv`,
                entriesToCSV(entries),
                'text/csv'
              )
            }
          >
            Export as CSV
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            disabled={entries.length === 0}
            onClick={() =>
              downloadFile(
                `rhs-symptom-tracker-${new Date().toISOString().slice(0, 10)}.json`,
                JSON.stringify(entries, null, 2),
                'application/json'
              )
            }
          >
            Export as JSON
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            disabled={entries.length === 0}
            onClick={() => window.print()}
          >
            Print history
          </button>
        </div>
        <p className="small muted" style={{ marginTop: '0.6rem' }}>
          Everything above is stored only in this browser. You can review or delete it from the{' '}
          <a href="/privacy">privacy page</a>.
        </p>
      </section>
    </div>
  );
}
