import type { Metadata } from 'next';
import Link from 'next/link';
import { BENEFITS_TOPICS } from '@/content';

export const metadata: Metadata = {
  title: 'UK benefits and disability support',
  description:
    'Straightforward guidance on PIP, Adult Disability Payment, Universal Credit, fit notes, work capability assessments, reasonable adjustments and Access to Work for people affected by Ramsay Hunt syndrome.',
};

export default function BenefitsIndexPage() {
  return (
    <div className="wrap page-header">
      <h1>UK benefits and disability support</h1>
      <p className="summary">
        The system decides on how your condition affects your daily life – not on the diagnosis
        alone. These pages explain the main routes in plain language, show you how to describe
        real-world effects, and link to the official guidance for the current rules.
      </p>

      <div className="banner" role="note" style={{ marginBottom: '1.5rem' }}>
        <strong>Where you live matters:</strong> England and Wales use Personal Independence
        Payment (PIP). Scotland uses Adult Disability Payment instead. Northern Ireland runs its
        own PIP service. Universal Credit operates UK-wide with some national differences.
      </div>

      <div className="grid grid-2">
        {BENEFITS_TOPICS.map((t) => (
          <div className="card" key={t.slug}>
            <h2 className="card__title" style={{ fontSize: '1.05rem' }}>
              <Link href={`/benefits/${t.slug}`}>{t.title}</Link>
            </h2>
            <p className="card__summary">{t.summary}</p>
          </div>
        ))}
      </div>

      <div className="banner banner--info" style={{ marginTop: '2rem' }}>
        <strong>Official sources:</strong> always check the current rules on{' '}
        <a href="https://www.gov.uk/pip" target="_blank" rel="noopener noreferrer">
          GOV.UK PIP
        </a>
        ,{' '}
        <a href="https://www.mygov.scot/adult-disability-payment" target="_blank" rel="noopener noreferrer">
          Adult Disability Payment (Scotland)
        </a>{' '}
        and{' '}
        <a href="https://www.nidirect.gov.uk/articles/personal-independence-payment-pip" target="_blank" rel="noopener noreferrer">
          PIP in Northern Ireland
        </a>
        . Independent advice is free from{' '}
        <a href="https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/pip/" target="_blank" rel="noopener noreferrer">
          Citizens Advice
        </a>
        .
      </div>
      <p className="small muted" style={{ marginTop: '1rem' }}>
        Eligibility always depends on the relevant rules and your individual circumstances. This
        site provides educational guidance only – it cannot assess claims or guarantee outcomes.
      </p>
    </div>
  );
}
