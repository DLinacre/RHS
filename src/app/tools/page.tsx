import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Personal health tools',
  description:
    'Private, on-device tools: symptom tracker, report generator, appointment preparation and your personal dashboard.',
};

export default function ToolsPage() {
  return (
    <div className="wrap page-header">
      <h1>Personal health tools</h1>
      <p className="summary">
        Three working tools that you can use right now — no account, no upload, no waiting. Your
        entries stay in this browser unless you export them yourself.
      </p>

      <div className="grid grid-3">
        <div className="card">
          <h2 className="card__title" style={{ fontSize: '1.05rem' }}>
            <Link href="/tools/tracker">Symptom tracker</Link>
          </h2>
          <p className="card__summary">
            Rate eleven areas of your day with simple sliders, add notes, see weekly summaries,
            search your history, edit or delete days, and export as CSV or JSON.
          </p>
          <p className="small muted mb-0">Features: daily entries · weekly averages · search · edit · delete · export · print</p>
        </div>
        <div className="card">
          <h2 className="card__title" style={{ fontSize: '1.05rem' }}>
            <Link href="/tools/reports">Report generator</Link>
          </h2>
          <p className="card__summary">
            Six document types — GP appointment summary, medical history, symptom summary,
            functional difficulties, disability assessment preparation and personal statement.
          </p>
          <p className="small muted mb-0">Features: guided questions · editable output · copy · print · download · save locally</p>
        </div>
        <div className="card">
          <h2 className="card__title" style={{ fontSize: '1.05rem' }}>
            <Link href="/tools/appointments">Appointment preparation</Link>
          </h2>
          <p className="card__summary">
            Tick symptoms, questions, records, treatments and the things you struggle to explain —
            then generate a short printable summary.
          </p>
          <p className="small muted mb-0">Features: checklists · printable summary · save and reload · clear</p>
        </div>
      </div>

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        <strong>Private by design:</strong> nothing you enter here is transmitted anywhere. See{' '}
        <Link href="/privacy">privacy and your data</Link> for the full picture, including export
        and delete controls.
      </div>

      <h2 className="section-title">Your dashboard</h2>
      <p className="content">
        The dashboard pulls together your learning progress, recent tracker entries, saved reports,
        checklists, notes, questions and appointment reminders — all from this device.
      </p>
      <Link className="btn" href="/dashboard">
        Open my dashboard
      </Link>
    </div>
  );
}
