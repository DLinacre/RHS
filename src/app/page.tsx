import Link from 'next/link';
import { StartMenu } from '@/components/StartMenu';
import { SYMPTOMS, URGENT } from '@/content';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Ramsay Hunt syndrome, explained and supported</h1>
          <p className="hero__lead">
            Whether you were diagnosed yesterday or you have been living with the effects for
            years, this hub helps you understand what happened, manage everyday difficulties and
            get your needs across – to doctors, to employers and to the people around you.
          </p>
          <div className="btn-row">
            <a className="btn" href="#start">
              Start with a question
            </a>
            <Link className="btn btn--secondary" href="/urgent">
              When to get urgent help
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
          <div className="grid grid-3">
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
