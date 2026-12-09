import type { Metadata } from 'next';
import Link from 'next/link';
import { URGENT } from '@/content';
import { TopicView } from '@/components/TopicView';

export const metadata: Metadata = {
  title: 'When to get urgent medical help',
  description:
    'Clear guidance on when to call 999, when to get same-day help, and when a routine appointment is enough – for people affected by Ramsay Hunt syndrome.',
  robots: { index: true, follow: true },
};

export default function UrgentPage() {
  return (
    <div className="wrap page-header">
      <div className="banner banner--urgent" role="alert" style={{ marginBottom: '1.2rem' }}>
        <h1 style={{ marginBottom: '0.4rem' }}>When to get urgent medical help</h1>
        <p className="mb-0">
          <strong>Call 999 now</strong> if you have face weakness with arm weakness or speech
          difficulty (possible stroke), sudden severe headache, confusion, chest pain or difficulty
          breathing. <strong>Do not delay urgent care to keep using this website.</strong>
        </p>
      </div>

      <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <h2 className="card__title" style={{ color: 'var(--danger)' }}>
            Emergency: 999 / A&amp;E
          </h2>
          <p className="card__summary">
            Possible stroke (FAST), sudden weakness elsewhere, severe head injury, collapse, chest
            pain, or thoughts of self-harm.
          </p>
        </div>
        <div className="card">
          <h2 className="card__title" style={{ color: 'var(--warning)' }}>
            Urgent: same day
          </h2>
          <p className="card__summary">
            New facial weakness, sudden hearing loss, eye pain or vision change, blisters near the
            eye, severe unsteadiness or fever with severe headache.
          </p>
        </div>
        <div className="card">
          <h2 className="card__title">Routine: GP appointment</h2>
          <p className="card__summary">
            Follow-up questions, stable symptoms, fit notes, forms, medication reviews and
            non-urgent mood or fatigue concerns.
          </p>
        </div>
      </div>

      <TopicView topic={URGENT} />

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Save these numbers now: <strong>999</strong> (emergency), <strong>111</strong> (urgent
        advice, free, 24/7), your GP surgery, and one person who can drive you. See{' '}
        <Link href="/knowledge/why-timely-assessment">why timely assessment matters</Link>.
      </div>
    </div>
  );
}
