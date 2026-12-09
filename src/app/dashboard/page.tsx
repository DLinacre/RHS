import type { Metadata } from 'next';
import Link from 'next/link';
import { DashboardApp } from '@/components/DashboardApp';

export const metadata: Metadata = {
  title: 'Your dashboard',
  description: 'Saved learning progress, symptom records, notes, questions and reminders — stored on your device only.',
};

export default function DashboardPage() {
  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/tools">Tools</Link> › <span>Dashboard</span>
      </nav>
      <h1>Your dashboard</h1>
      <p className="summary">
        A private overview of what you have saved on this device: learning progress, tracker
        entries, documents, reminders, questions and notes. No account required.
      </p>
      <DashboardApp />
      <div className="btn-row" style={{ marginTop: '1.5rem' }}>
        <Link className="btn btn--secondary" href="/tools/tracker">Tracker</Link>
        <Link className="btn btn--secondary" href="/tools/reports">Reports</Link>
        <Link className="btn btn--secondary" href="/tools/appointments">Appointments</Link>
        <Link className="btn btn--secondary" href="/privacy">Privacy & data controls</Link>
      </div>
    </div>
  );
}
