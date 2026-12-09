'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NervePathSvg, type NerveSelection, type NerveViewMode } from './illustrations/NervePathSvg';

interface NerveInfo {
  id: NerveSelection;
  name: string;
  simple: string;
  advanced: string;
  symptoms: { label: string; href: string }[];
}

const NERVES: NerveInfo[] = [
  {
    id: 'cn7',
    name: 'Facial nerve (cranial nerve VII)',
    simple:
      'The nerve that moves your face – smiling, frowning, closing your eye – and carries taste from the front of your tongue. In Ramsay Hunt syndrome this is the nerve the virus attacks.',
    advanced:
      'The motor root plus the nervus intermedius exit the pons, traverse the internal auditory canal, turn at the geniculate ganglion inside the facial canal, give off the chorda tympani (taste, salivation), then exit at the stylomastoid foramen and branch across the face. Varicella-zoster virus reactivates in the geniculate ganglion, producing inflammation along the nerve.',
    symptoms: [
      { label: 'Facial weakness or paralysis', href: '/symptoms/facial-paralysis' },
      { label: 'Difficulty closing the eye', href: '/symptoms/difficulty-blinking' },
      { label: 'Altered taste', href: '/symptoms/taste-disturbances' },
      { label: 'Facial nerve pain', href: '/symptoms/facial-nerve-pain' },
      { label: 'Synkinesis (crossed signals as it heals)', href: '/symptoms/synkinesis' },
    ],
  },
  {
    id: 'cn8',
    name: 'Vestibulocochlear nerve (cranial nerve VIII)',
    simple:
      'Two nerves bundled together: one carries hearing, one carries balance. Because they travel beside the facial nerve, they can be inflamed in Ramsay Hunt syndrome too.',
    advanced:
      'CN VIII has two divisions. The cochlear nerve carries auditory information from the organ of Corti to the cochlear nuclei. The vestibular nerve carries canal and otolith signals to the vestibular nuclei. Both traverse the internal auditory canal with CN VII, so ganglionitis and canal oedema can compromise all three.',
    symptoms: [
      { label: 'Hearing loss', href: '/symptoms/hearing-loss' },
      { label: 'Tinnitus', href: '/symptoms/tinnitus' },
      { label: 'Vertigo', href: '/symptoms/vertigo' },
      { label: 'Balance difficulties', href: '/symptoms/balance-difficulties' },
    ],
  },
  {
    id: 'geniculate',
    name: 'Geniculate ganglion',
    simple:
      'A tiny relay station on the facial nerve, deep inside the skull bone. This is the place where the chickenpox virus has usually been hiding – and where it wakes up.',
    advanced:
      'The geniculate ganglion is the sensory ganglion of the facial nerve at the first genu of the facial canal. It houses the cell bodies that keep varicella-zoster virus dormant after childhood chickenpox. Reactivation here – geniculate ganglionitis – defines Ramsay Hunt syndrome and produces the classic triad: ear pain, ear vesicles and facial palsy.',
    symptoms: [
      { label: 'Ear pain', href: '/symptoms/facial-nerve-pain' },
      { label: 'Rash in or around the ear', href: '/urgent' },
      { label: 'Facial weakness', href: '/symptoms/facial-weakness' },
    ],
  },
  {
    id: 'branches',
    name: 'Facial branches across the face',
    simple:
      'After leaving the skull, the facial nerve splits into five branches that fan across your face like fingers. Which branch is weakest shapes what you notice.',
    advanced:
      'In the parotid gland the nerve divides into temporal, zygomatic, buccal, marginal mandibular and cervical branches, supplying the frontalis, orbicularis oculi, orbicularis oris and lower-face musculature. Forehead sparing suggests upper-motor neuron lesions (e.g. stroke) rather than RHS – an important clinical distinction.',
    symptoms: [
      { label: 'Difficulty smiling or frowning', href: '/symptoms/facial-weakness' },
      { label: 'Weak smile / lopsided mouth', href: '/symptoms/facial-paralysis' },
      { label: 'Difficulty eating or drinking', href: '/symptoms/facial-weakness' },
    ],
  },
];

export function NerveExplorer() {
  const [selected, setSelected] = useState<NerveSelection>('cn7');
  const [view, setView] = useState<NerveViewMode>('normal');
  const [depth, setDepth] = useState<'simple' | 'advanced'>('simple');
  const info = NERVES.find((n) => n.id === selected)!;

  return (
    <div className="anatomy-layout">
      <div>
        <div className="anatomy-toolbar" role="toolbar" aria-label="Diagram controls">
          <div className="btn-row" style={{ margin: 0 }} role="group" aria-label="View mode">
            <button type="button" className="btn btn--small" aria-pressed={view === 'normal'} onClick={() => setView('normal')}>
              Normal anatomy
            </button>
            <button type="button" className="btn btn--small" aria-pressed={view === 'rhs'} onClick={() => setView('rhs')}>
              Ramsay Hunt involvement
            </button>
          </div>
        </div>
        <div className="anatomy-art card">
          <NervePathSvg interactive selected={selected} onSelect={setSelected} view={view} />
          {view === 'rhs' && (
            <p className="banner banner--info small" role="status" style={{ margin: '0.75rem' }}>
              Highlighted: the virus usually reactivates at the geniculate ganglion and inflames
              the facial nerve. The hearing and balance nerve is affected in some people, never
              guaranteed in everyone – and brainstem signs (double vision, limb weakness, slurred
              speech) are <strong>not</strong> Ramsay Hunt and need 999.
            </p>
          )}
        </div>
      </div>

      <div>
        <div className="card" aria-label="Nerve structures">
          <h2 style={{ fontSize: '1.05rem', marginTop: 0 }}>Choose a nerve</h2>
          <div className="anatomy-list">
            {NERVES.map((n) => (
              <button
                key={n.id}
                type="button"
                className="anatomy-item"
                aria-pressed={selected === n.id}
                onClick={() => setSelected(n.id)}
              >
                {n.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card anatomy-detail" aria-live="polite" aria-label={`Details for ${info.name}`}>
          <h2 style={{ fontSize: '1.3rem', marginTop: 0 }}>{info.name}</h2>
          <div className="btn-row" role="group" aria-label="Explanation depth" style={{ margin: '0.5rem 0 0.75rem' }}>
            <button type="button" className="btn btn--small btn--secondary" aria-pressed={depth === 'simple'} onClick={() => setDepth('simple')}>
              Simple explanation
            </button>
            <button type="button" className="btn btn--small btn--secondary" aria-pressed={depth === 'advanced'} onClick={() => setDepth('advanced')}>
              More detail
            </button>
          </div>
          <p>{depth === 'simple' ? info.simple : info.advanced}</p>
          <h3 style={{ fontSize: '1rem' }}>Symptoms when this is affected</h3>
          <ul>
            {info.symptoms.map((s) => (
              <li key={s.href + s.label}>
                <Link href={s.href}>{s.label}</Link>
              </li>
            ))}
          </ul>
          <p className="small muted" style={{ marginBottom: 0 }}>
            Everyone’s picture is different – hearing and balance are spared in many people; facial
            weakness is not guaranteed either. Only an assessment can tell you what is affected in you.
          </p>
        </div>
      </div>
    </div>
  );
}
