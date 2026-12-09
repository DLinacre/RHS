'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PATHWAYS } from '@/content';
import {
  loadNotes,
  loadQuestions,
  loadReminders,
  makeId,
  pathwayProgress,
  saveNotes,
  saveQuestions,
  saveReminders,
} from '@/lib/progress';
import { loadEntries, TRACKER_METRICS } from '@/lib/tracker';
import { loadSavedReports } from '@/lib/reports';
import { loadSavedAppointments } from '@/lib/appointments';

export function DashboardApp() {
  const [ready, setReady] = useState(false);
  const [pathwayStates, setPathwayStates] = useState<{ slug: string; viewed: number; total: number }[]>([]);
  const [entries, setEntries] = useState(loadEntries());
  const [reports, setReports] = useState(loadSavedReports());
  const [appointments, setAppointments] = useState(loadSavedAppointments());
  const [reminders, setReminders] = useState(loadReminders());
  const [questions, setQuestions] = useState(loadQuestions());
  const [notes, setNotes] = useState(loadNotes());
  const [reminderText, setReminderText] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    setPathwayStates(
      PATHWAYS.map((p) => {
        const prog = pathwayProgress(p.slug, p.steps.length);
        return { slug: p.slug, viewed: prog.viewed, total: p.steps.length };
      })
    );
    setEntries(loadEntries());
    setReports(loadSavedReports());
    setAppointments(loadSavedAppointments());
    setReminders(loadReminders());
    setQuestions(loadQuestions());
    setNotes(loadNotes());
    setReady(true);
  }, []);

  if (!ready) return <p className="muted">Loading your dashboard…</p>;

  const totalViewed = pathwayStates.reduce((n, p) => n + p.viewed, 0);
  const totalSteps = pathwayStates.reduce((n, p) => n + p.total, 0);
  const anyData =
    entries.length > 0 ||
    reports.length > 0 ||
    appointments.length > 0 ||
    reminders.length > 0 ||
    questions.length > 0 ||
    notes.length > 0 ||
    totalViewed > 0;

  return (
    <div>
      {!anyData && (
        <div className="empty-state" style={{ marginBottom: '1.2rem' }}>
          <p>
            <strong>No data recorded yet.</strong>
          </p>
          <p className="mb-0">
            Your saved progress, records, questions and reminders will appear here as you use the
            site. Everything stays on this device.
          </p>
        </div>
      )}

      <div className="dash-grid">
        <section className="card" aria-labelledby="dash-progress">
          <h2 id="dash-progress" style={{ fontSize: '1.1rem' }}>
            Learning progress
          </h2>
          {totalViewed === 0 ? (
            <p className="muted">Nothing visited yet — start with a pathway from the home page.</p>
          ) : (
            <>
              <p className="small muted">
                {totalViewed} of {totalSteps} pathway steps visited in total.
              </p>
              <ul style={{ paddingLeft: '1.1rem' }}>
                {pathwayStates
                  .filter((p) => p.viewed > 0)
                  .map((p) => (
                    <li key={p.slug}>
                      <Link href={`/pathways/${p.slug}`}>
                        {PATHWAYS.find((x) => x.slug === p.slug)?.title}
                      </Link>{' '}
                      <span className="muted small">
                        ({p.viewed}/{p.total} steps)
                      </span>
                    </li>
                  ))}
              </ul>
            </>
          )}
        </section>

        <section className="card" aria-labelledby="dash-tracker">
          <h2 id="dash-tracker" style={{ fontSize: '1.1rem' }}>
            Symptom tracker
          </h2>
          {entries.length === 0 ? (
            <p className="muted">No entries yet.</p>
          ) : (
            <>
              <p className="small muted">
                {entries.length} day{entries.length === 1 ? '' : 's'} recorded. Most recent:{' '}
                <time dateTime={entries[0].date}>{entries[0].date}</time>
              </p>
              <div className="table-wrap">
                <table className="data">
                  <thead>
                    <tr>
                      <th scope="col">Date</th>
                      <th scope="col">Overall of rated items</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.slice(0, 5).map((e) => {
                      const vals = TRACKER_METRICS.map((m) => e.ratings[m.id]).filter(
                        (v): v is number => typeof v === 'number'
                      );
                      const avg = vals.length
                        ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)
                        : '—';
                      return (
                        <tr key={e.date}>
                          <td>{e.date}</td>
                          <td>{avg} / 4</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <p style={{ marginTop: '0.7rem' }}>
            <Link href="/tools/tracker">Open tracker →</Link>
          </p>
        </section>

        <section className="card" aria-labelledby="dash-docs">
          <h2 id="dash-docs" style={{ fontSize: '1.1rem' }}>
            Documents
          </h2>
          <ul style={{ paddingLeft: '1.1rem' }}>
            <li>
              {reports.length} saved report{reports.length === 1 ? '' : 's'} —{' '}
              <Link href="/tools/reports">open report generator</Link>
            </li>
            <li>
              {appointments.length} saved appointment checklist
              {appointments.length === 1 ? '' : 's'} —{' '}
              <Link href="/tools/appointments">open appointment tool</Link>
            </li>
          </ul>
        </section>

        <section className="card" aria-labelledby="dash-reminders">
          <h2 id="dash-reminders" style={{ fontSize: '1.1rem' }}>
            Appointment reminders
          </h2>
          {reminders.length === 0 ? (
            <p className="muted">No reminders yet.</p>
          ) : (
            <ul style={{ paddingLeft: '1.1rem' }}>
              {reminders.map((r) => (
                <li key={r.id}>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={r.done}
                      onChange={() => {
                        const next = reminders.map((x) => (x.id === r.id ? { ...x, done: !x.done } : x));
                        setReminders(next);
                        saveReminders(next);
                      }}
                    />
                    <span>
                      <strong>{r.date}</strong> — {r.text}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          <div className="field">
            <label className="field__label" htmlFor="rem-date">
              Add a reminder
            </label>
            <input
              id="rem-date"
              type="date"
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
            />
            <input
              type="text"
              placeholder="What is it for? e.g. audiology appointment"
              value={reminderText}
              onChange={(e) => setReminderText(e.target.value)}
              style={{ marginTop: '0.4rem' }}
              aria-label="Reminder description"
            />
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            disabled={!reminderDate || !reminderText.trim()}
            onClick={() => {
              const next = [
                ...reminders,
                { id: makeId('rem'), date: reminderDate, text: reminderText.trim(), done: false },
              ].sort((a, b) => a.date.localeCompare(b.date));
              setReminders(next);
              saveReminders(next);
              setReminderDate('');
              setReminderText('');
            }}
          >
            Add reminder
          </button>
          <p className="small muted" style={{ marginTop: '0.5rem' }}>
            Reminders are a list on this device — they do not send notifications.
          </p>
        </section>

        <section className="card" aria-labelledby="dash-questions">
          <h2 id="dash-questions" style={{ fontSize: '1.1rem' }}>
            Saved questions
          </h2>
          {questions.length === 0 ? (
            <p className="muted">No questions saved yet — jot them down here as they occur to you.</p>
          ) : (
            <ul style={{ paddingLeft: '1.1rem' }}>
              {questions.map((q) => (
                <li key={q.id}>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={q.done}
                      onChange={() => {
                        const next = questions.map((x) => (x.id === q.id ? { ...x, done: !x.done } : x));
                        setQuestions(next);
                        saveQuestions(next);
                      }}
                    />
                    <span>{q.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          <div className="field">
            <input
              type="text"
              placeholder="Add a question for my next appointment"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              aria-label="New question"
            />
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            disabled={!questionText.trim()}
            onClick={() => {
              const next = [
                { id: makeId('q'), text: questionText.trim(), createdAt: new Date().toISOString() },
                ...questions,
              ];
              setQuestions(next);
              saveQuestions(next);
              setQuestionText('');
            }}
          >
            Save question
          </button>
        </section>

        <section className="card" aria-labelledby="dash-notes">
          <h2 id="dash-notes" style={{ fontSize: '1.1rem' }}>
            Recent notes
          </h2>
          {notes.length === 0 ? (
            <p className="muted">No notes yet.</p>
          ) : (
            <ul style={{ paddingLeft: '1.1rem' }}>
              {notes.slice(0, 8).map((n) => (
                <li key={n.id}>
                  <span className="small muted">
                    {new Date(n.createdAt).toLocaleDateString('en-GB')}
                  </span>{' '}
                  {n.text}
                </li>
              ))}
            </ul>
          )}
          <div className="field">
            <textarea
              placeholder="A quick note to myself…"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              aria-label="New note"
              style={{ minHeight: '4.5rem' }}
            />
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            disabled={!noteText.trim()}
            onClick={() => {
              const next = [
                { id: makeId('n'), text: noteText.trim(), createdAt: new Date().toISOString() },
                ...notes,
              ];
              setNotes(next);
              saveNotes(next);
              setNoteText('');
            }}
          >
            Save note
          </button>
        </section>
      </div>

      <div className="banner banner--info" style={{ marginTop: '1.2rem' }}>
        Everything on this dashboard lives in this browser. Export or delete it from{' '}
        <Link href="/privacy">privacy and your data</Link>.
      </div>
    </div>
  );
}
