'use client';

import { useState } from 'react';

interface Stage {
  id: string;
  label: string;
  when: string;
  what: string;
  honest: string;
  ask: string[];
}

const STAGES: Stage[] = [
  {
    id: 'reactivation',
    label: 'The virus wakes up',
    when: 'Before you notice anything – days to weeks earlier',
    what: 'Varicella-zoster virus, dormant in the facial nerve’s ganglion since chickenpox, starts replicating again. Stress, illness or age-related immune dips can all be part of why now.',
    honest: 'You cannot feel this stage. It cannot be prevented by anything you do or don’t do today.',
    ask: ['Why did it happen to me?', 'Could it happen again?'],
  },
  {
    id: 'early-pain',
    label: 'Early ear pain (± rash)',
    when: 'Day 0 – the first warning sign',
    what: 'Deep burning or stabbing ear pain, often before anything is visible. For many people the blisters appear 1–7 days later, in or around the ear, the canal or the mouth.',
    honest: 'Some people never get visible blisters (zoster sine herpete). Absent rash does not rule it out – doctors treat the picture, not just the skin.',
    ask: ['Could this be shingles?', 'Should I start antiviral medicine today?'],
  },
  {
    id: 'facial-weakness',
    label: 'Facial weakness or paralysis',
    when: 'Usually within days of the pain',
    what: 'One-sided facial droop, weak smile, or inability to close the eye on the painful side. The forehead is usually involved – unlike typical stroke patterns.',
    honest: 'The speed and severity vary enormously between people. Complete paralysis and subtle weakness are both “Ramsay Hunt” – the label matters less than protecting the eye and starting treatment.',
    ask: ['How do I protect my eye right now?', 'Am I being treated within the 72-hour window?'],
  },
  {
    id: 'hearing-balance',
    label: 'Possible hearing and balance effects',
    when: 'With, before or after the facial weakness',
    what: 'Sudden or gradual hearing loss, tinnitus, vertigo and unsteadiness may appear if the hearing or balance nerve is inflamed.',
    honest: 'These may be mild, severe or absent. Their presence or absence says nothing simple about your long-term outcome – but sudden hearing loss is an emergency whatever the cause.',
    ask: ['Is my hearing affected – can I have a hearing test today?', 'What is the plan for the vertigo?'],
  },
  {
    id: 'assessment',
    label: 'Medical assessment',
    when: 'Ideally within 72 hours of symptoms',
    what: 'Examination of the ear, face and balance; hearing test; usually a diagnosis from the picture itself. MRI or other tests are used when the picture is unusual or not improving.',
    honest: 'Diagnosis is mostly clinical. Not every unexplained facial palsy is RHS – Lyme disease, Bell’s palsy, tumours and stroke must be considered and ruled out where appropriate.',
    ask: ['What conditions were ruled out?', 'Do I need imaging? If not, why not?'],
  },
  {
    id: 'treatment',
    label: 'Early treatment',
    when: 'As soon as possible – the sooner the better',
    what: 'Antiviral medicine (e.g. aciclovir) plus corticosteroids are the standard first-line combination, usually for 7–10 days. Eye drops or night taping if the eye will not close. Pain relief and antiemetics as needed.',
    honest: 'Early treatment improves the odds but guarantees nothing. Antivirals work best within 72 hours. Some damage, once done, does not reverse – honest recovery conversations start here.',
    ask: ['What exactly should I take, and for how long?', 'What side effects should I watch for?'],
  },
  {
    id: 'rehabilitation',
    label: 'Rehabilitation and recovery',
    when: 'Weeks to months',
    what: 'Facial exercises (neuromuscular retraining), vestibular rehabilitation, hearing aids or assistive devices, eye-care routines, pain strategies. Regular review of what is improving and what is not.',
    honest: 'Most meaningful recovery happens in the first 3 months and continues for up to 12 months or more. “Most recovery” is not “your recovery” – graphs describe populations, not your face.',
    ask: ['Am I seeing a facial therapy specialist?', 'When will we review progress?'],
  },
  {
    id: 'persistent',
    label: 'Persistent symptoms',
    when: 'Months to years for some',
    what: 'For a significant minority, some problems last: facial weakness or synkinesis, hearing loss, tinnitus, fatigue, balance issues. These are managed, not ignored – and management has genuinely improved.',
    honest: 'If you are still struggling at 6 months, it is not because you failed. It means the nerve injury was real and severe. Long-term support exists – see the living with long-term symptoms centre.',
    ask: ['What are my long-term options for this?', 'Should I see a specialist centre rather than only my GP?'],
  },
  {
    id: 'long-term',
    label: 'Long-term management',
    when: 'Years, for the rest of your life if needed',
    what: 'Ongoing strategies: hearing devices and communication tactics, eye care, pain management, fatigue pacing, mental health support, workplace and benefits support, annual reviews.',
    honest: 'This page cannot promise recovery, and it cannot give an honest deadline – anyone who does is guessing. What is certain: you are not alone, and practical help exists for every persistent effect.',
    ask: ['What should my long-term care plan contain?', 'What support am I entitled to?'],
  },
];

export function RecoveryTimeline() {
  const [activeId, setActiveId] = useState<string>(STAGES[0].id);
  const active = STAGES.find((s) => s.id === activeId)!;
  const activeIndex = STAGES.findIndex((s) => s.id === activeId);

  return (
    <div className="tl-layout">
      <div className="tl-rail" role="tablist" aria-label="Recovery stages" aria-orientation="vertical">
        {STAGES.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            id={`tl-tab-${s.id}`}
            aria-selected={activeId === s.id}
            aria-controls="tl-panel"
            className="tl-stage"
            onClick={() => setActiveId(s.id)}
          >
            <span className="tl-stage__dot" aria-hidden="true">{i + 1}</span>
            <span className="tl-stage__label">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="card tl-panel" role="tabpanel" id="tl-panel" aria-labelledby={`tl-tab-${active.id}`}>
        <p className="tl-when">{active.when}</p>
        <h2 style={{ marginTop: '0.25rem', fontSize: '1.5rem' }}>{active.label}</h2>
        <h3 className="day-h3">What can happen</h3>
        <p>{active.what}</p>
        <h3 className="day-h3">Honest expectations</h3>
        <p>{active.honest}</p>
        <h3 className="day-h3">Questions to ask</h3>
        <ul>
          {active.ask.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <div className="tl-progress" role="progressbar" aria-valuenow={activeIndex + 1} aria-valuemin={1} aria-valuemax={STAGES.length} aria-label="Stage position">
          <div className="tl-progress__fill" style={{ width: `${((activeIndex + 1) / STAGES.length) * 100}%` }} />
        </div>
        <p className="small muted" style={{ marginBottom: 0 }}>
          Stage {activeIndex + 1} of {STAGES.length} · Recovery varies enormously between people.
          No one – including your doctor – can honestly tell you your outcome in advance.
        </p>
      </div>
    </div>
  );
}
