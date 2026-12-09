import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { getSources } from '@/content';

export const metadata: Metadata = {
  title: 'Get support – you are not alone with this',
  description:
    'Where to turn when Ramsay Hunt syndrome is overwhelming you: crisis lines, the charities that actually help (Facial Palsy UK, RNID, Tinnitus UK, Changing Faces), money and work rights, support for carers, and how to get local help.',
  robots: { index: true, follow: true },
};

/** External phone link with consistent labelling. */
function Tel({ n, children }: { n: string; children?: ReactNode }) {
  return (
    <a href={`tel:${n.replace(/\s/g, '')}`}>
      {children ?? n}
    </a>
  );
}

interface Service {
  name: string;
  href: string;
  best: string;
  details: string;
  /** React node for contact info so phone numbers can be tapped. */
  contact: ReactNode;
}

const SERVICES: Service[] = [
  {
    name: 'Facial Palsy UK',
    href: 'https://www.facialpalsy.org.uk/',
    best: 'Facial weakness, eye care worries, synkinesis, "what do I do about my face?"',
    details:
      'The facial paralysis charity, with RHS-specific information, virtual support groups run by specialist facial therapists, and a free community where you can talk to people who have actually been through it.',
    contact: (
      <>
        Helpline <Tel n="03000309333">0300 030 9333</Tel> (voicemail – they aim to call back within
        about 10 working days) · support@facialpalsy.org.uk
      </>
    ),
  },
  {
    name: 'RNID',
    href: 'https://rnid.org.uk/',
    best: 'Hearing loss in one or both ears, tinnitus, communication in daily life',
    details:
      'The deafness and hearing-loss charity. Their Contact Centre answers in plain language, and their local "RNID Near You" drop-ins, BSL video and Relay UK options exist precisely for people who struggle to use a standard phone call.',
    contact: (
      <>
        Contact Centre <Tel n="08088080123">0808 808 0123</Tel> (Mon–Fri 8:30–17:00; Relay UK:
        18001 0808 808 0123; BSL via their "Convo" service) · rnid.org.uk
      </>
    ),
  },
  {
    name: 'Tinnitus UK (formerly British Tinnitus Association)',
    href: 'https://www.tinnitus.org.uk/',
    best: 'Constant ringing, buzzing or hissing keeping you awake or wearing you down',
    details:
      'The national tinnitus charity. Take their free "Take on Tinnitus" e-learning course, call their helpline, or join the online forum and local support groups — many members have tinnitus themselves.',
    contact: (
      <>
        Helpline <Tel n="08000180527">0800 018 0527</Tel> (Mon–Fri 10:00–16:00) ·
        helpline@tinnitus.org.uk · tinnitus.org.uk
      </>
    ),
  },
  {
    name: 'Changing Faces',
    href: 'https://www.changingfaces.org.uk/',
    best: 'The confidence and identity side of a changed face – staring, avoidance, "people treat me differently"',
    details:
      'The UK’s leading charity for people living with a visible difference – including facial paralysis. Their Support Service helps with confidence, work, relationships and public encounters; they also campaign against discrimination.',
    contact: (
      <>
        Support Service <Tel n="03000120275">0300 012 0275</Tel> · changingfaces.org.uk
      </>
    ),
  },
  {
    name: 'Citizens Advice',
    href: 'https://www.citizensadvice.org.uk/',
    best: 'Benefits applications, debt, work rights, housing pressure after the illness',
    details:
      'Free, independent, confidential advice in England, Wales, Scotland and Northern Ireland. They help with PIP forms, Universal Credit problems, fit notes, sick pay and debt — often the hardest part of coming out of an illness like this.',
    contact: (
      <>
        England Adviceline <Tel n="08001448848">0800 144 8848</Tel> (Mon–Fri 9:00–17:00) · Wales
        0800 702 2020 · see citizensadvice.org.uk/contact-us/ for Scotland &amp; NI
      </>
    ),
  },
  {
    name: 'ACAS · Access to Work',
    href: 'https://www.acas.org.uk/',
    best: 'Work – adjustments, returning after sick leave, fears about dismissal',
    details:
      'ACAS gives free, impartial advice on your rights at work (including reasonable adjustments under the Equality Act 2010). Access to Work can fund practical things: hearing equipment, telephones, support workers and workplace coaches – see gov.uk/access-to-work.',
    contact: (
      <>
        ACAS <Tel n="03001231100">0300 123 1100</Tel> (GB, Mon–Fri 8:00–18:00) · Access to Work{' '}
        <Tel n="08001217479">0800 121 7479</Tel>
      </>
    ),
  },
  {
    name: 'Carers UK',
    href: 'https://www.carersuk.org/',
    best: 'For the person supporting you – partner, family member, friend',
    details:
      'Free advice and helpline for unpaid carers: rights, Carer’s Allowance, GP notations, emergency planning and local carers’ groups. Unpaid carers of people with RHS are often exhausted too – they need support, not just patience.',
    contact: (
      <>
        Helpline <Tel n="08088087777">0808 808 7777</Tel> (Mon–Fri 9:00–18:00) · carersuk.org
      </>
    ),
  },
  {
    name: 'Hub of Hope',
    href: 'https://www.hubofhope.co.uk/',
    best: '"I need local, human support near me – what exists?"',
    details:
      'A free national database (from the charity Chasing the Stigma) – type your postcode and see every local mental-health service: NHS teams, charities, peer groups and community support. Better than endlessly googling.',
    contact: (
      <>
        hubofhope.co.uk – no phone needed, just a postcode
      </>
    ),
  },
];

const PAGE_SOURCE_IDS = [
  'nhs-shingles',
  'nhs-mental-health',
  'samaritans',
  'every-mind-matters-urgent',
  'mind-infoline',
  'hub-of-hope',
  'fpuk',
  'rnid',
  'bta',
  'changing-faces',
  'citizens-advice',
  'acas',
  'govuk-access-to-work',
  'carers-uk',
];

export default function SupportPage() {
  const sources = getSources(PAGE_SOURCE_IDS);

  return (
    <div className="wrap page-header content">
      <h1>Get support – wherever you are with this</h1>
      <p className="summary">
        Ramsay Hunt syndrome doesn’t just affect one ear and one side of your face. It can shake
        your sleep, your confidence, your work, your hearing and your sense that life is fair.
        <strong> You are not weak for finding it hard – and you are not alone.</strong> This page
        gathers the real, human support that exists: crisis lines, the charities worth contacting,
        work and money rights, and help for the people around you.
      </p>

      <div className="banner banner--urgent" role="alert" style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ marginBottom: '0.4rem', fontSize: '1.15rem' }}>
          If you feel you cannot go on right now
        </h2>
        <p className="mb-0">
          If you might harm yourself or someone else,{' '}
          <strong>
            call <Tel n="999">999</Tel> now or go to A&amp;E
          </strong>
          . For urgent mental health support that is not an emergency: call{' '}
          <strong>
            <Tel n="111">111</Tel>, select option 2
          </strong>{' '}
          (England, 24/7). Or call{' '}
          <strong>
            Samaritans on <Tel n="116123">116 123</Tel>
          </strong>{' '}
          (free, 24/7, every day – never “not bad enough” to ring). You can also text{' '}
          <strong>SHOUT to 85258</strong>.{' '}
          <Link href="/urgent">See urgent medical warning signs</Link>.
        </p>
      </div>

      <h2 className="section-title">The eight kinds of help that matter most</h2>
      <p className="content muted">
        Every entry below was checked on 9 December 2026. Hours and numbers change – when in doubt,
        use the linked website, which is always authoritative. If your hearing makes phone calls
        hard, ask for Relay UK (type 18001 then the number) or contact services by email or web
        chat – the organisations below all offer this.
      </p>

      <div className="grid grid-2" style={{ gap: '1rem' }}>
        {SERVICES.map((s) => (
          <section key={s.name} className="card" aria-label={s.name}>
            <h3 className="card__title">
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.name}
              </a>
            </h3>
            <p className="small" style={{ margin: '0 0 0.4rem', color: 'var(--primary)' }}>
              Best for: {s.best}
            </p>
            <p className="card__summary">{s.details}</p>
            <p className="small muted" style={{ marginBottom: 0 }}>
              {s.contact}
            </p>
          </section>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: '2rem' }}>
        Your medical route – and how to make every appointment count
      </h2>
      <ol className="content">
        <li>
          <strong>Start with your GP.</strong> Describe the facial weakness, ear pain and any
          blisters – RHS is often mistaken for Bell’s palsy, so mention the ear symptoms
          explicitly. Ask about facial palsy specialist pathways (Facial Palsy UK lists them).
        </li>
        <li>
          <strong>Ask about</strong> an ENT opinion, an audiology hearing test, and eye-care advice
          if your eye does not close fully (lubrication, taping – see{' '}
          <Link href="/knowledge/eye-care">eye care</Link>).
        </li>
        <li>
          <strong>Come prepared.</strong> Print a summary of your symptoms, dates and questions –
          the free <Link href="/tools/reports">report generator</Link> and{' '}
          <Link href="/tools/appointments">appointment preparation</Link> tools do this, stored
          only on your device.
        </li>
        <li>
          <strong>If anything changes suddenly</strong> – new weakness, worsening hearing, eye
          pain/vision change, severe headache – see the{' '}
          <Link href="/urgent">urgent help</Link> page and don’t wait.
        </li>
      </ol>

      <h2 className="section-title">Money and work, briefly</h2>
      <p className="content">
        Many people with RHS cannot do their job while symptoms are at their worst, and some
        symptoms (fatigue, hearing loss, concentration) linger. You may be entitled to{' '}
        <strong>Personal Independence Payment</strong> (or Adult Disability Payment in Scotland),{' '}
        <strong>Employment and Support Allowance</strong>, statutory sick pay and workplace
        adjustments. The full, honest detail is on the <Link href="/benefits">benefits hub</Link>{' '}
        – built with GOV.UK, nidirect, MyGov.scot and Citizens Advice. For anything adversarial at
        work, start with ACAS or Citizens Advice – both free.
      </p>

      <h2 className="section-title">If you are supporting someone with RHS</h2>
      <p className="content">
        You may be the one doing the phoning, the paperwork and the night feeds of worry. That is
        real caring, not just "helping out". Ask the GP to note you as a carer; ask the local
        council or trust for a <strong>carer’s assessment</strong>; and please do your own thing for
        your own wellbeing. Practical RHS-specific guidance lives in{' '}
        <Link href="/family">Family &amp; carers</Link>, and{' '}
        <strong>Carers UK</strong> above is a genuinely useful first call.
      </p>
      <p className="content">
        If you want to share this page with someone else, please do — it is built for exactly that.
        Just don’t share their medical details without their OK.
      </p>

      <h2 className="section-title">Still lost? Do this one thing</h2>
      <p className="content">
        If you remember nothing else: <strong>ring your GP surgery and say “I have Ramsay Hunt
        syndrome and I am struggling”</strong>. Nurses field this sentence every day. They can
        arrange an urgent slot, flag your notes, and point you to local mental health and rehab
        routes. You don’t need the right words. You don’t need an emergency to deserve support.
      </p>

      <div className="banner banner--info" style={{ marginTop: '1.5rem' }}>
        This page signposts real, external organisations; it is not a recommendation of one route
        over another, and not medical advice. Numbers and opening hours can change – always confirm
        on the organisation’s own site before relying on them. See the{' '}
        <Link href="/disclaimer">medical disclaimer</Link> and{' '}
        <Link href="/privacy">privacy information</Link>.
      </div>

      <section aria-labelledby="sources-support" style={{ marginTop: '1.5rem' }}>
        <h2 id="sources-support" style={{ fontSize: '1.1rem' }}>
          Sources
        </h2>
        <ul className="source-list small">
          {sources.map((s) => (
            <li key={s.id}>
              <span className="source-org">{s.org}</span>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
              {s.note ? <div className="muted">{s.note}</div> : null}
            </li>
          ))}
        </ul>
        <p className="reviewed">
          Information reviewed on <time dateTime="2026-12-09">9 December 2026</time>.
        </p>
      </section>
    </div>
  );
}
