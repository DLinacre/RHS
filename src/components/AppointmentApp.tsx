'use client';

import { useEffect, useState } from 'react';
import {
  DIFFICULTY_OPTIONS,
  QUESTION_OPTIONS,
  RECORD_OPTIONS,
  SYMPTOM_OPTIONS,
  TREATMENT_OPTIONS,
  buildSummary,
  deleteAppointment,
  loadSavedAppointments,
  loadSelection,
  saveAppointment,
  saveSelection,
  type AppointmentSelection,
} from '@/lib/appointments';

const GROUPS: {
  key: keyof AppointmentSelection;
  legend: string;
  hint: string;
  options: string[];
}[] = [
  { key: 'symptoms', legend: 'Symptoms I want to discuss', hint: 'Pick everything relevant — you can still change your mind later.', options: SYMPTOM_OPTIONS },
  { key: 'questions', legend: 'Questions I want to ask', hint: 'Choose the ones you would otherwise forget in the room.', options: QUESTION_OPTIONS },
  { key: 'records', legend: 'Records I need to bring', hint: 'Paper or phone — whichever works for you.', options: RECORD_OPTIONS },
  { key: 'treatments', legend: 'Treatments I have tried', hint: 'Include anything that did not help — that is useful information too.', options: TREATMENT_OPTIONS },
  { key: 'difficulties', legend: 'Problems I struggle to explain', hint: 'Selecting these adds a line to your summary so you can point at it instead of performing it.', options: DIFFICULTY_OPTIONS },
];

export function AppointmentApp() {
  const [selection, setSelection] = useState<AppointmentSelection | null>(null);
  const [summary, setSummary] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [saved, setSaved] = useState(loadSavedAppointments());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSelection(loadSelection());
    setSaved(loadSavedAppointments());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && selection) saveSelection(selection);
  }, [selection, ready]);

  if (!ready || !selection) return <p className="muted">Loading appointment assistant…</p>;

  const toggle = (key: keyof AppointmentSelection, option: string) => {
    setSelection((s) => {
      if (!s) return s;
      const list = s[key];
      if (!Array.isArray(list)) return s;
      return {
        ...s,
        [key]: list.includes(option) ? list.filter((x) => x !== option) : [...list, option],
      };
    });
  };

  const selectedCount = GROUPS.reduce((n, g) => n + (selection[g.key] as string[]).length, 0);

  return (
    <div>
      <section className="card" aria-labelledby="appt-when">
        <h2 id="appt-when" style={{ fontSize: '1.15rem' }}>
          When is the appointment?
        </h2>
        <div className="grid grid-2">
          <div className="field">
            <label className="field__label" htmlFor="appt-date">Date and time (optional)</label>
            <input
              id="appt-date"
              type="text"
              value={selection.when ?? ''}
              onChange={(e) => setSelection({ ...selection, when: e.target.value })}
              placeholder="e.g. 18 December, 10:40am"
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="appt-who">Who am I seeing? (optional)</label>
            <input
              id="appt-who"
              type="text"
              value={selection.who ?? ''}
              onChange={(e) => setSelection({ ...selection, who: e.target.value })}
              placeholder="e.g. GP, audiology, occupational health"
            />
          </div>
        </div>
      </section>

      {GROUPS.map((g) => {
        const list = selection[g.key] as string[];
        return (
          <fieldset key={g.key} style={{ marginTop: '1rem' }}>
            <legend>
              {g.legend} <span className="muted small">({list.length} selected)</span>
            </legend>
            <p className="field__hint" style={{ marginTop: '-0.3rem' }}>
              {g.hint}
            </p>
            <div className="grid grid-2">
              {g.options.map((opt) => (
                <label key={opt} className="check">
                  <input
                    type="checkbox"
                    checked={list.includes(opt)}
                    onChange={() => toggle(g.key, opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
        );
      })}

      <div className="btn-row" style={{ marginTop: '1.2rem' }}>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setSummary(buildSummary(selection));
            setMessage('Summary built from your selections. Print it or keep it on screen.');
          }}
        >
          Generate appointment summary
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            if (window.confirm('Clear all selections?')) {
              const empty: AppointmentSelection = {
                symptoms: [],
                questions: [],
                records: [],
                treatments: [],
                difficulties: [],
                when: '',
                who: '',
              };
              setSelection(empty);
              setSummary('');
              setMessage('Selections cleared.');
            }
          }}
        >
          Clear selections
        </button>
        <span className="small muted">{selectedCount} items selected</span>
      </div>
      {message && (
        <p role="status" style={{ marginTop: '0.6rem' }}>
          {message}
        </p>
      )}

      <section className="card" aria-labelledby="appt-summary" style={{ marginTop: '1.2rem' }}>
        <h2 id="appt-summary" style={{ fontSize: '1.15rem' }}>
          Your summary
        </h2>
        {summary === '' ? (
          <div className="empty-state">
            <p className="mb-0">
              No summary yet. Pick your items above and press <strong>Generate appointment summary</strong>{' '}
              — or jump straight to the printable version once you are ready.
            </p>
          </div>
        ) : (
          <>
            <pre
              style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'inherit',
                background: 'var(--surface-2)',
                padding: '1rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                margin: 0,
              }}
            >
              {summary}
            </pre>
            <div className="btn-row" style={{ marginTop: '0.9rem' }}>
              <button type="button" className="btn btn--secondary" onClick={() => window.print()}>
                Print
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(summary);
                    setMessage('Copied to clipboard.');
                  } catch {
                    setMessage('Could not copy automatically — select the text and copy manually.');
                  }
                }}
              >
                Copy
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  saveAppointment(selection);
                  setSaved(loadSavedAppointments());
                  setMessage('Saved on this device.');
                }}
              >
                Save this checklist
              </button>
            </div>
          </>
        )}
      </section>

      <section className="card" aria-labelledby="appt-saved" style={{ marginTop: '1.2rem' }}>
        <h2 id="appt-saved" style={{ fontSize: '1.15rem' }}>
          Saved checklists
        </h2>
        {saved.length === 0 ? (
          <div className="empty-state">
            <p className="mb-0">No saved checklists yet.</p>
          </div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {saved.map((a) => {
              const count =
                a.selection.symptoms.length +
                a.selection.questions.length +
                a.selection.records.length +
                a.selection.treatments.length +
                a.selection.difficulties.length;
              return (
                <li key={a.id} style={{ borderBottom: '1px solid var(--border)', padding: '0.6rem 0' }}>
                  <strong>
                    {a.selection.when || new Date(a.createdAt).toLocaleDateString('en-GB')}
                  </strong>{' '}
                  <span className="muted small">({count} items)</span>
                  <div className="btn-row" style={{ marginTop: '0.4rem' }}>
                    <button
                      type="button"
                      className="btn btn--secondary btn--small"
                      onClick={() => {
                        setSelection(a.selection);
                        setSummary(buildSummary(a.selection));
                        setMessage('Loaded saved checklist.');
                      }}
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      className="btn btn--danger btn--small"
                      onClick={() => {
                        deleteAppointment(a.id);
                        setSaved(loadSavedAppointments());
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
