'use client';

import { useEffect, useState } from 'react';
import {
  EMPTY_ANSWERS,
  REPORT_TYPES,
  clearDraft,
  deleteSavedReport,
  generateReport,
  loadDraft,
  loadSavedReports,
  newReportId,
  saveDraft,
  saveReport,
  type ReportAnswers,
  type ReportType,
} from '@/lib/reports';
import { downloadFile } from '@/lib/storage';
import { SYMPTOMS } from '@/content';

const CONDITION_CHOICES = SYMPTOMS.map((s) => s.title);

export function ReportApp() {
  const [type, setType] = useState<ReportType>('gp-appointment');
  const [answers, setAnswers] = useState<ReportAnswers>({ ...EMPTY_ANSWERS });
  const [output, setOutput] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [saved, setSaved] = useState(loadSavedReports());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const draft = loadDraft();
    setType(draft.type);
    setAnswers(draft.answers);
    setSaved(loadSavedReports());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveDraft(type, answers);
  }, [type, answers, ready]);

  const set = <K extends keyof ReportAnswers>(key: K, value: ReportAnswers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
  };

  const toggleCondition = (label: string) => {
    setAnswers((a) => ({
      ...a,
      conditions: a.conditions.includes(label)
        ? a.conditions.filter((c) => c !== label)
        : [...a.conditions, label],
    }));
  };

  const generate = () => {
    const text = generateReport(type, answers);
    setOutput(text);
    setMessage('Document generated from your answers. You can edit it below before printing or saving.');
  };

  const currentInfo = REPORT_TYPES.find((r) => r.id === type)!;

  if (!ready) return <p className="muted">Loading report generator…</p>;

  return (
    <div>
      <section className="card" aria-labelledby="report-type-heading">
        <h2 id="report-type-heading" style={{ fontSize: '1.15rem' }}>
          1. Choose the document you need
        </h2>
        <div className="field">
          <label className="field__label" htmlFor="report-type">
            Report type
          </label>
          <select id="report-type" value={type} onChange={(e) => setType(e.target.value as ReportType)}>
            {REPORT_TYPES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
          <span className="field__hint">{currentInfo.purpose}</span>
        </div>

        <h2 style={{ fontSize: '1.15rem' }}>2. Answer in your own words</h2>
        <p className="small muted">
          Nothing here is pre-filled with assumptions. Missing answers appear as “—” in the
          document; they are never invented.
        </p>

        <fieldset>
          <legend>Which symptoms or conditions affect you?</legend>
          <div className="grid grid-2">
            {CONDITION_CHOICES.map((c) => (
              <label key={c} className="check">
                <input
                  type="checkbox"
                  checked={answers.conditions.includes(c)}
                  onChange={() => toggleCondition(c)}
                />
                <span>{c}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-2">
          <div className="field">
            <label className="field__label" htmlFor="f-name">Your name (optional)</label>
            <input id="f-name" type="text" value={answers.name ?? ''} onChange={(e) => set('name', e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="f-since">How long have you had them?</label>
            <input id="f-since" type="text" value={answers.sinceWhen} onChange={(e) => set('sinceWhen', e.target.value)} placeholder="e.g. since March 2026" />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="f-freq">How often do they occur?</label>
            <input id="f-freq" type="text" value={answers.frequency} onChange={(e) => set('frequency', e.target.value)} placeholder="e.g. constant, or most days" />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="f-appts">Appointments, tests or referrals</label>
            <input id="f-appts" type="text" value={answers.appointments} onChange={(e) => set('appointments', e.target.value)} placeholder="e.g. audiology booked for January" />
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="f-worse">What makes them worse?</label>
          <textarea id="f-worse" value={answers.worseWhen} onChange={(e) => set('worseWhen', e.target.value)} placeholder="e.g. background noise, evenings, tired days" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-better">What makes them easier to manage?</label>
          <textarea id="f-better" value={answers.betterWhen} onChange={(e) => set('betterWhen', e.target.value)} placeholder="e.g. quiet rooms, written instructions, short rests" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-impact">How do they affect your everyday life?</label>
          <textarea id="f-impact" value={answers.dailyImpact} onChange={(e) => set('dailyImpact', e.target.value)} placeholder="Describe a real day: what is harder, what you avoid, what help you need." />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-help">What help or support do you need?</label>
          <textarea id="f-help" value={answers.helpNeeded} onChange={(e) => set('helpNeeded', e.target.value)} placeholder="e.g. written instructions, quiet workspace, someone to repeat questions" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-support">Support or treatment received so far</label>
          <textarea id="f-support" value={answers.supportReceived} onChange={(e) => set('supportReceived', e.target.value)} placeholder="e.g. antivirals, hearing aids, physiotherapy, counselling" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-treat">Treatments tried and how they went</label>
          <textarea id="f-treat" value={answers.treatmentsTried} onChange={(e) => set('treatmentsTried', e.target.value)} />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-work">Effect on work or study</label>
          <textarea id="f-work" value={answers.workImpact} onChange={(e) => set('workImpact', e.target.value)} placeholder="e.g. reduced hours, cannot follow meetings, needing written tasks" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="f-other">Anything else you want to include</label>
          <textarea id="f-other" value={answers.otherNotes} onChange={(e) => set('otherNotes', e.target.value)} />
        </div>

        <div className="btn-row">
          <button type="button" className="btn" onClick={generate}>
            Generate document
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              if (window.confirm('Clear all answers in this draft?')) {
                setAnswers({ ...EMPTY_ANSWERS });
                setOutput('');
                clearDraft();
                setMessage('Draft cleared.');
              }
            }}
          >
            Clear draft
          </button>
        </div>
        {message && (
          <p role="status" style={{ marginTop: '0.75rem' }}>
            {message}
          </p>
        )}
      </section>

      <section className="card" aria-labelledby="report-output-heading" style={{ marginTop: '1.2rem' }}>
        <h2 id="report-output-heading" style={{ fontSize: '1.15rem' }}>
          3. Your document
        </h2>
        {output === '' ? (
          <div className="empty-state">
            <p className="mb-0">
              No document generated yet. Answer the questions above and press{' '}
              <strong>Generate document</strong>.
            </p>
          </div>
        ) : (
          <>
            <div className="field">
              <label className="field__label" htmlFor="report-output">
                Edit before you use it — it should sound like you
              </label>
              <textarea
                id="report-output"
                value={output}
                onChange={(e) => setOutput(e.target.value)}
                style={{ minHeight: '20rem', fontFamily: 'ui-monospace, monospace', fontSize: '0.92rem' }}
              />
            </div>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(output);
                    setMessage('Copied to clipboard.');
                  } catch {
                    setMessage('Could not copy automatically — select the text and copy manually.');
                  }
                }}
              >
                Copy
              </button>
              <button type="button" className="btn btn--secondary" onClick={() => window.print()}>
                Print
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() =>
                  downloadFile(
                    `rhs-${type}-${new Date().toISOString().slice(0, 10)}.txt`,
                    output,
                    'text/plain'
                  )
                }
              >
                Download .txt
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const info = REPORT_TYPES.find((r) => r.id === type)!;
                  saveReport({
                    id: newReportId(),
                    type,
                    title: `${info.title} — ${new Date().toLocaleDateString('en-GB')}`,
                    body: output,
                    createdAt: new Date().toISOString(),
                  });
                  setSaved(loadSavedReports());
                  setMessage('Saved on this device.');
                }}
              >
                Save to this device
              </button>
            </div>
          </>
        )}
      </section>

      <section className="card" aria-labelledby="report-saved-heading" style={{ marginTop: '1.2rem' }}>
        <h2 id="report-saved-heading" style={{ fontSize: '1.15rem' }}>
          Saved reports
        </h2>
        {saved.length === 0 ? (
          <div className="empty-state">
            <p className="mb-0">No saved reports yet — generate one above and press “Save to this device”.</p>
          </div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {saved.map((r) => (
              <li key={r.id} style={{ borderBottom: '1px solid var(--border)', padding: '0.6rem 0' }}>
                <strong>{r.title}</strong>
                <div className="btn-row" style={{ marginTop: '0.4rem' }}>
                  <button
                    type="button"
                    className="btn btn--secondary btn--small"
                    onClick={() => {
                      setOutput(r.body);
                      setType(r.type);
                      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    }}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary btn--small"
                    onClick={() =>
                      downloadFile(
                        `rhs-report-${r.id}.txt`,
                        r.body,
                        'text/plain'
                      )
                    }
                  >
                    Download
                  </button>
                  <button
                    type="button"
                    className="btn btn--danger btn--small"
                    onClick={() => {
                      deleteSavedReport(r.id);
                      setSaved(loadSavedReports());
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
