import type { Metadata } from 'next';
import Link from 'next/link';
import { AppointmentApp } from '@/components/AppointmentApp';

export const metadata: Metadata = {
  title: 'Appointment preparation',
  description:
    'Build a checklist of symptoms, questions, records and treatments to bring — then generate a short printable appointment summary.',
};

export default function AppointmentsPage() {
  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/tools">Tools</Link> › <span>Appointment preparation</span>
      </nav>
      <h1>Appointment preparation</h1>
      <p className="summary">
        Prepare without writing long explanations: tick what matters, generate a one-page summary,
        and take it into the room with you. Saved on this device only.
      </p>
      <AppointmentApp />
      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Want the full question list first? See{' '}
        <Link href="/pathways/explaining-to-my-doctor">help explaining my condition to my doctor</Link>.
      </div>
    </div>
  );
}
