import Link from 'next/link';
import { StartMenu } from '@/components/StartMenu';
import { SYMPTOMS, URGENT } from '@/content';
import {
  ArtEar,
  ArtNerve,
  ArtSymptoms,
  ArtLongTerm,
  ArtEveryday,
  ArtFamily,
  ArtAppointment,
  ArtBenefits,
} from '@/components/EntryArt';

const ENTRY_POINTS = [
  {
    href: '/anatomy',
    title: 'What happened in my ear?',
    text: 'Explore an interactive map of the outer, middle and inner ear.',
    Art: ArtEar,
  },
  {
    href: '/anatomy/nerves',
    title: 'Understand my nerves',
    text: 'Follow the facial and hearing nerves – and why symptoms happen.',
    Art: ArtNerve,
  },
  {
    href: '/symptoms',
    title: 'Explore my symptoms',
    text: 'Hearing, tinnitus, balance, face, taste, pain, energy and mood.',
    Art: ArtSymptoms,
  },
  {
    href: '/living',
    title: 'Long-term effects',
    text: 'Practical guides: hearing loss, tinnitus, fatigue, pain and more.',
    Art: ArtLongTerm,
  },
  {
    href: '/day-in-life',
    title: 'Manage everyday life',
    text: 'Real situations and the hidden effort behind each one.',
    Art: ArtEveryday,
  },
  {
    href: '/family',
    title: 'Help my family understand',
    text: 'Plain explanations and support for partners, carers and children.',
    Art: ArtFamily,
  },
  {
    href: '/tools/appointments',
    title: 'Prepare for appointments',
    text: 'Build a checklist and a printable one-page summary for your GP.',
    Art: ArtAppointment,
  },
  {
    href: '/benefits',
    title: 'Benefits and support',
    text: 'PIP, ADP, Universal Credit, fit notes and workplace rights.',
    Art: ArtBenefits,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Ramsay Hunt syndrome affects more than your face</h1>
          <p className="hero__lead">
            It can also affect your <strong>hearing, balance, nerves and everyday life</strong>.
            This free hub explains what happened in your ear, what to expect, and how to live
            well with the effects – in plain English, with illustrations, at your own pace.
          </p>
          <div className="btn-row">
            <Link className="btn" href="/anatomy">
              Explore my ear interactively
            </Link>
            <Link className="btn btn--secondary" href="/recovery">
              See the recovery timeline
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: '2rem' }}>
        <div className="banner banner--urgent" role="note" style={{ margin: '1.5rem 0' }}>
          <strong>Need help now?</strong> Sudden face weakness with arm weakness or speech
          difficulty can be a stroke – <strong>call 999</strong>. New sudden hearing loss, eye
          pain or vision change need same-day help.{' '}
          <Link href="/urgent">See all warning signs</Link>.
        </div>

        <section aria-labelledby="entries-heading" style={{ marginBottom: '2rem' }}>
          <h2 id="entries-heading" className="section-title">
            Start where you are
          </h2>
          <div className="entry-grid">
            {ENTRY_POINTS.map(({ href, title, text, Art }) => (
              <Link key={href} href={href} className="entry-card">
                <Art />
                <h3>{title}</h3>
                <p>{text}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="start" aria-labelledby="start-heading" style={{ scrollMarginTop: '5rem' }}>
          <h2 id="start-heading" className="section-title">
            What would you like help understanding today?
          </h2>
          <p className="content">
            Choose one option below. You can come back to this list at any time – nothing is
            scored, nothing is stored about you, and you can move at your own pace.
          </p>
          <StartMenu />
          <p style={{ marginTop: '1rem' }}>
            <Link href="/">↩ Return to the main menu</Link>
          </p>
        </section>

        <section aria-labelledby="symptoms-heading">
          <h2 id="symptoms-heading" className="section-title">
            Quick access: symptoms
          </h2>
          <div className="chips">
            {SYMPTOMS.map((s) => (
              <Link key={s.slug} className="chip" href={`/symptoms/${s.slug}`}>
                {s.title}
              </Link>
            ))}
          </div>
          <p style={{ marginTop: '0.8rem' }}>
            <Link href="/symptoms">Browse the full symptom library →</Link>
          </p>
        </section>

        <section aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="section-title">
            Practical tools – private, on your device
          </h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="card__title">
                <Link href="/tools/tracker">Symptom tracker</Link>
              </h3>
              <p className="card__summary">
                Record how each day affects you with simple sliders. Weekly summaries, history,
                editing and export – stored only in this browser.
              </p>
            </div>
            <div className="card">
              <h3 className="card__title">
                <Link href="/tools/reports">Report generator</Link>
              </h3>
              <p className="card__summary">
                Answer plain questions and get editable documents: GP summaries, medical history,
                functional difficulties and personal statements.
              </p>
            </div>
            <div className="card">
              <h3 className="card__title">
                <Link href="/tools/appointments">Appointment preparation</Link>
              </h3>
              <p className="card__summary">
                Pick symptoms, questions and records to bring – then print a one-page summary so
                nothing important gets forgotten.
              </p>
            </div>
          </div>
          <p style={{ marginTop: '0.8rem' }}>
            <Link href="/tools">All tools and your dashboard →</Link>
          </p>
        </section>

        <section aria-labelledby="learn-heading">
          <h2 id="learn-heading" className="section-title">
            Learn at your own pace
          </h2>
          <div className="grid grid-4">
            <div className="card">
              <h3 className="card__title">
                <Link href="/knowledge">Medical knowledge centre</Link>
              </h3>
              <p className="card__summary">
                What the condition is, how diagnosis works, treatments and the limits of the
                evidence – at three reading levels.
              </p>
            </div>
            <div className="card">
              <h3 className="card__title">
                <Link href="/living">Living with long-term symptoms</Link>
              </h3>
              <p className="card__summary">
                Practical guides: hearing, tinnitus, balance, fatigue, pain, independence and
                wellbeing.
              </p>
            </div>
            <div className="card">
              <h3 className="card__title">
                <Link href="/support">Get support with RHS</Link>
              </h3>
              <p className="card__summary">
                Facial Palsy UK, RNID, Tinnitus UK, Changing Faces, crisis lines, carers – the
                humans you can actually ring when this gets too much.
              </p>
            </div>
            <div className="card">
              <h3 className="card__title">
                <Link href="/benefits">UK benefits & disability support</Link>
              </h3>
              <p className="card__summary">
                PIP and Adult Disability Payment, Universal Credit, fit notes, assessments and
                workplace rights – with official links.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="urgent-heading">
          <h2 id="urgent-heading" className="section-title">
            Medical and emergency guidance
          </h2>
          <div className="card">
            <h3 className="card__title">
              <Link href="/urgent">{URGENT.title}</Link>
            </h3>
            <p className="card__summary">{URGENT.summary}</p>
            <div className="btn-row" style={{ marginTop: '0.8rem' }}>
              <Link className="btn btn--secondary btn--small" href="/urgent">
                See warning signs
              </Link>
              <Link className="btn btn--secondary btn--small" href="/disclaimer">
                Medical disclaimer
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="search-heading" style={{ marginTop: '2.4rem' }}>
          <h2 id="search-heading" className="section-title">
            Search this site
          </h2>
          <p className="content">
            Looking for a specific term? Try the search page for matches across symptoms,
            knowledge, guides, benefits and the glossary.
          </p>
          <Link className="btn" href="/search">
            Open search
          </Link>
        </section>

        <p className="small muted" style={{ marginTop: '2.5rem' }}>
          This website provides educational information and is not a substitute for professional
          medical advice, diagnosis or treatment. Always seek the advice of a qualified healthcare
          provider with any questions about a medical condition.{' '}
          <Link href="/disclaimer">Read the full disclaimer</Link>.
        </p>
      </div>
    </>
  );
}
