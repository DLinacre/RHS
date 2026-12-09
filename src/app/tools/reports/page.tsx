import type { Metadata } from 'next';
import Link from 'next/link';
import { ReportApp } from '@/components/ReportApp';

export const metadata: Metadata = {
  title: 'Report generator',
  description:
    'Generate GP appointment summaries, medical history, symptom summaries, functional difficulty reports, assessment preparation documents and personal statements from your own answers.',
};

export default function ReportsPage() {
  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/tools">Tools</Link> › <span>Report generator</span>
      </nav>
      <h1>Report generator</h1>
      <p className="summary">
        Answer straightforward questions and get an editable document using only what you typed.
        Nothing is invented — missing answers show as “—”. Copy, print, download or save on this
        device.
      </p>
      <ReportApp />
      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Generated documents are your own words, not clinical records. Review them before sending
        anything: <Link href="/disclaimer">medical disclaimer</Link>.
      </div>
    </div>
  );
}
