import type { Metadata } from 'next';
import Link from 'next/link';
import { TrackerApp } from '@/components/TrackerApp';

export const metadata: Metadata = {
  title: 'Symptom tracker',
  description:
    'Record daily symptoms with simple sliders: tinnitus, hearing, fatigue, sleep, dizziness, balance, headaches, pain, concentration and facial symptoms. Stored on your device only.',
};

export default function TrackerPage() {
  return (
    <div className="wrap page-header">
      <nav aria-label="Breadcrumb" className="small" style={{ marginBottom: '0.6rem' }}>
        <Link href="/tools">Tools</Link> › <span>Symptom tracker</span>
      </nav>
      <h1>Symptom tracker</h1>
      <p className="summary">
        Record how each day actually went. Your entries stay in this browser — they are never
        uploaded — and you can export or delete them at any time. Ratings are personal records,
        not medical scores.
      </p>
      <TrackerApp />
      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        Tip: bring your tracker to appointments — a fortnight of entries says more than memory. See{' '}
        <Link href="/benefits/describing-function">describing how your condition affects you</Link>{' '}
        for how to turn entries into words for assessments.
      </div>
    </div>
  );
}
