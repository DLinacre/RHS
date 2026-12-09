import type { Source } from './types';

/**
 * Registry of every external source referenced by the site.
 * Links were selected from reputable organisations (NHS, NICE, GOV.UK,
 * NINDS, RNID, Facial Palsy UK and peer-reviewed research) and reviewed
 * on 2026-12-09.
 */
export const SOURCES: Source[] = [
  // NHS
  {
    id: 'nhs-shingles',
    org: 'NHS',
    title: 'Shingles',
    url: 'https://www.nhs.uk/conditions/shingles/',
    kind: 'guidance',
    note: 'Covers shingles, its complications (including Ramsay Hunt syndrome), antiviral treatment and when to seek urgent help.',
  },
  {
    id: 'nhs-bells-palsy',
    org: 'NHS',
    title: "Bell's palsy",
    url: 'https://www.nhs.uk/conditions/bells-palsy/',
    kind: 'guidance',
    note: "Used for comparison with Ramsay Hunt syndrome – both affect the facial nerve.",
  },
  {
    id: 'nhs-tinnitus',
    org: 'NHS',
    title: 'Tinnitus',
    url: 'https://www.nhs.uk/conditions/tinnitus/',
    kind: 'guidance',
  },
  {
    id: 'nhs-hearing-loss',
    org: 'NHS',
    title: 'Hearing loss',
    url: 'https://www.nhs.uk/conditions/hearing-loss/',
    kind: 'guidance',
  },
  {
    id: 'nhs-vertigo',
    org: 'NHS',
    title: 'Vertigo',
    url: 'https://www.nhs.uk/conditions/vertigo/',
    kind: 'guidance',
  },
  {
    id: 'nhs-stroke-symptoms',
    org: 'NHS',
    title: 'Stroke symptoms (FAST)',
    url: 'https://www.nhs.uk/conditions/stroke/symptoms/',
    kind: 'guidance',
  },
  {
    id: 'nhs-999',
    org: 'NHS ambulance services',
    title: 'When to call 999 (North West Ambulance Service)',
    url: 'https://www.nwas.nhs.uk/services/urgent-and-emergency-care-999/when-to-call-999/',
    kind: 'guidance',
  },
  {
    id: 'nhs-fit-notes',
    org: 'NHS',
    title: 'Fit notes (statement of fitness for work)',
    url: 'https://www.nhs.uk/nhs-services/gps/getting-a-fit-note/',
    kind: 'guidance',
  },
  {
    id: 'nhs-dry-eyes',
    org: 'NHS',
    title: 'Dry eyes',
    url: 'https://www.nhs.uk/symptoms/dry-eyes/',
    kind: 'guidance',
  },
  {
    id: 'nhs-migraine',
    org: 'NHS',
    title: 'Migraine',
    url: 'https://www.nhs.uk/conditions/migraine/',
    kind: 'guidance',
  },
  {
    id: 'nhs-anxiety',
    org: 'NHS',
    title: 'Anxiety',
    url: 'https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder-gad/',
    kind: 'guidance',
  },
  {
    id: 'nhs-depression',
    org: 'NHS',
    title: 'Depression',
    url: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/',
    kind: 'guidance',
  },
  {
    id: 'nhs-insomnia',
    org: 'NHS',
    title: 'Insomnia (sleep problems)',
    url: 'https://www.nhs.uk/conditions/insomnia/',
    kind: 'guidance',
  },
  {
    id: 'nhs-fatigue',
    org: 'NHS',
    title: 'Tiredness and fatigue',
    url: 'https://www.nhs.uk/symptoms/tiredness-and-fatigue/',
    kind: 'guidance',
  },
  {
    id: 'nhs-balance-problems',
    org: 'NHS',
    title: 'Balance problems',
    url: 'https://www.nhs.uk/symptoms/dizziness/',
    kind: 'guidance',
  },
  {
    id: 'nhs-care-support',
    org: 'NHS',
    title: 'Care and support',
    url: 'https://www.nhs.uk/social-care-and-support/',
    kind: 'guidance',
  },
  {
    id: 'nhs-mental-health',
    org: 'NHS',
    title: 'Mental health',
    url: 'https://www.nhs.uk/mental-health/',
    kind: 'guidance',
  },
  {
    id: 'nhs-otitis-media',
    org: 'NHS',
    title: 'Middle ear infection (otitis media)',
    url: 'https://www.nhs.uk/conditions/ear-infections/',
    kind: 'guidance',
  },
  // NICE
  {
    id: 'nice-shingles',
    org: 'NICE Clinical Knowledge Summaries',
    title: 'Shingles: background information and management (NICE CKS)',
    url: 'https://cks.nice.org.uk/topics/shingles/',
    kind: 'guidance',
    note: 'Evidence-based primary care summary covering antiviral treatment (within 72 hours of rash onset) and complications, including Ramsay Hunt syndrome (herpes zoster oticus).',
  },
  // GOV.UK
  {
    id: 'govuk-pip',
    org: 'GOV.UK',
    title: 'Personal Independence Payment (PIP)',
    url: 'https://www.gov.uk/pip',
    kind: 'guidance',
  },
  {
    id: 'govuk-pip-how-much',
    org: 'GOV.UK',
    title: 'PIP: how much you get',
    url: 'https://www.gov.uk/pip/how-much-youll-get',
    kind: 'guidance',
  },
  {
    id: 'govuk-uc',
    org: 'GOV.UK',
    title: 'Universal Credit',
    url: 'https://www.gov.uk/universal-credit',
    kind: 'guidance',
  },
  {
    id: 'govuk-wca',
    org: 'GOV.UK',
    title: 'Universal Credit and the work capability assessment',
    url: 'https://www.gov.uk/government/publications/universal-credit-if-you-have-a-disability-or-health-condition-quick-guide/universal-credit-if-you-have-a-disability-or-health-condition',
    kind: 'guidance',
    note: 'Explains limited capability for work (LCW) and limited capability for work and work-related activity (LCWRA).',
  },
  {
    id: 'govuk-fit-notes',
    org: 'GOV.UK',
    title: 'Fit notes',
    url: 'https://www.gov.uk/government/publications/the-fit-note-a-guide-for-patients-and-employees/the-fit-note-guidance-for-patients-and-employees',
    kind: 'guidance',
  },
  {
    id: 'govuk-access-to-work',
    org: 'GOV.UK',
    title: 'Access to Work',
    url: 'https://www.gov.uk/access-to-work',
    kind: 'guidance',
  },
  {
    id: 'govuk-equality-act',
    org: 'GOV.UK',
    title: 'Equality Act 2010',
    url: 'https://www.gov.uk/definition-of-disability-under-equality-act-2010',
    kind: 'guidance',
  },
  {
    id: 'govuk-sick-pay',
    org: 'GOV.UK',
    title: 'Statutory Sick Pay',
    url: 'https://www.gov.uk/statutory-sick-pay',
    kind: 'guidance',
  },
  {
    id: 'govuk-carers-allowance',
    org: 'GOV.UK',
    title: "Carer's Allowance",
    url: 'https://www.gov.uk/carers-allowance',
    kind: 'guidance',
  },
  {
    id: 'govuk-esa',
    org: 'GOV.UK',
    title: 'Employment and Support Allowance (ESA)',
    url: 'https://www.gov.uk/employment-support-allowance',
    kind: 'guidance',
  },
  // Devolved administrations
  {
    id: 'mygov-adp',
    org: 'MyGov.scot (Scottish Government)',
    title: 'Adult Disability Payment',
    url: 'https://www.mygov.scot/adult-disability-payment',
    kind: 'guidance',
    note: 'Adult Disability Payment replaces PIP for people living in Scotland.',
  },
  {
    id: 'nidirect-pip',
    org: 'nidirect (Northern Ireland)',
    title: 'Personal Independence Payment in Northern Ireland',
    url: 'https://www.nidirect.gov.uk/articles/personal-independence-payment-pip',
    kind: 'guidance',
  },
  // Specialist organisations
  {
    id: 'fpuk',
    org: 'Facial Palsy UK',
    title: 'Ramsay Hunt syndrome – Facial Palsy UK information page',
    url: 'https://www.facialpalsy.org.uk/causesanddiagnoses/ramsay-hunt-syndrome/',
    kind: 'support',
    note: 'Charity supporting people with facial palsy; provides information, helpline and peer support.',
  },
  {
    id: 'rnid',
    org: 'RNID',
    title: 'RNID – hearing loss, deafness and tinnitus',
    url: 'https://rnid.org.uk/',
    kind: 'support',
    note: 'Charity for people who are deaf, have hearing loss or tinnitus.',
  },
  {
    id: 'bta',
    org: 'British Tinnitus Association',
    title: 'The British Tinnitus Association',
    url: 'https://www.tinnitus.org.uk/',
    kind: 'support',
    note: 'Information and support specifically for people with tinnitus.',
  },
  {
    id: 'entuk',
    org: 'ENT UK',
    title: 'ENT UK (British Association of Otolaryngology)',
    url: 'https://www.entuk.org/',
    kind: 'reference',
    note: 'Professional body for ear, nose and throat specialists.',
  },
  {
    id: 'stroke-association',
    org: 'Stroke Association',
    title: 'Stroke Association',
    url: 'https://www.stroke.org.uk/',
    kind: 'support',
  },
  {
    id: 'citizens-advice-pip',
    org: 'Citizens Advice',
    title: 'Help with PIP',
    url: 'https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/pip/',
    kind: 'support',
    note: 'Independent advice on claiming PIP, linked from GOV.UK.',
  },
  // Reference / research
  {
    id: 'ninds-bells-palsy',
    org: "NINDS (National Institute of Neurological Disorders and Stroke)",
    title: "Bell's Palsy Information Page",
    url: 'https://www.ninds.nih.gov/health-information/disorders/bells-palsy',
    kind: 'reference',
  },
  {
    id: 'pubmed-rhs',
    org: 'PubMed (NIH)',
    title: 'PubMed search: Ramsay Hunt syndrome',
    url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Ramsay+Hunt+syndrome',
    kind: 'research',
    note: 'Living search of peer-reviewed research. Evidence on Ramsay Hunt syndrome is limited by the rarity of the condition.',
  },
  {
    id: 'pubmed-sweeney-gilden',
    org: 'PubMed (NIH)',
    title: 'Sweeney CJ, Gilden DH. Ramsay Hunt syndrome. J Neurol Neurosurg Psychiatry 2001;71(2):149–154',
    url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%22Ramsay+Hunt+syndrome%22+Sweeney+Gilden',
    kind: 'research',
    note: 'Widely cited review of Ramsay Hunt syndrome covering causes, symptoms and treatment evidence.',
  },
  {
    id: 'pubmed-antivirals-facial-palsy',
    org: 'PubMed (NIH)',
    title: 'PubMed search: antiviral treatment for facial palsy',
    url: 'https://pubmed.ncbi.nlm.nih.gov/?term=antiviral+facial+palsy+randomised',
    kind: 'research',
    note: 'Search of randomised trials of antiviral treatment in facial palsy; results are mixed and depend on the underlying cause.',
  },
];

export const SOURCE_MAP: Record<string, Source> = Object.fromEntries(
  SOURCES.map((s) => [s.id, s])
);

export function getSources(ids: string[]): Source[] {
  return ids.map((id) => SOURCE_MAP[id]).filter(Boolean);
}
