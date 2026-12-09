import type { Guide, Pathway, Topic } from './types';
import { KNOWLEDGE_TOPICS, KNOWLEDGE_MAP } from './knowledge';
import { SYMPTOMS_A } from './symptoms-a';
import { SYMPTOMS_B } from './symptoms-b';
import { LONGTERM_A } from './longterm-a';
import { LONGTERM_B } from './longterm-b';
import { BENEFITS } from './benefits';
import { FAMILY } from './family';
import { URGENT } from './urgent';
import { PATHWAYS, PATHWAY_MAP } from './pathways';
import { GLOSSARY, GLOSSARY_MAP } from './glossary';
import { SOURCES } from './sources';

export * from './types';
export { KNOWLEDGE_TOPICS, KNOWLEDGE_MAP, KNOWLEDGE_SECTIONS } from './knowledge';
export { PATHWAYS, PATHWAY_MAP } from './pathways';
export { GLOSSARY, GLOSSARY_MAP } from './glossary';
export { SOURCES, SOURCE_MAP, getSources } from './sources';
export { URGENT } from './urgent';

export const SYMPTOMS: Topic[] = [...SYMPTOMS_A, ...SYMPTOMS_B];
export const GUIDES: Guide[] = [...LONGTERM_A, ...LONGTERM_B];
export const BENEFITS_TOPICS: Topic[] = BENEFITS;
export const FAMILY_TOPICS: Topic[] = FAMILY;

export const SYMPTOM_MAP: Record<string, Topic> = Object.fromEntries(
  SYMPTOMS.map((t) => [t.slug, t])
);
export const GUIDE_MAP: Record<string, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g])
);
export const BENEFITS_MAP: Record<string, Topic> = Object.fromEntries(
  BENEFITS.map((t) => [t.slug, t])
);
export const FAMILY_MAP: Record<string, Topic> = Object.fromEntries(
  FAMILY.map((t) => [t.slug, t])
);

/** Long-term living centre groupings. */
export const LIVING_SECTIONS: { heading: string; blurb: string; categories: Guide['category'][] }[] = [
  {
    heading: 'Hearing and tinnitus',
    blurb: 'Living with hearing changes, one deaf ear and constant sound.',
    categories: ['hearing'],
  },
  {
    heading: 'Balance and safety',
    blurb: 'Staying steady, retraining balance and preventing falls.',
    categories: ['balance'],
  },
  {
    heading: 'Face and eyes',
    blurb: 'Daily life with facial weakness and eye protection.',
    categories: ['face'],
  },
  {
    heading: 'Energy and concentration',
    blurb: 'Pacing, fatigue and keeping your focus at work.',
    categories: ['energy'],
  },
  {
    heading: 'Pain',
    blurb: 'Building a workable day-to-day pain plan.',
    categories: ['pain'],
  },
  {
    heading: 'Independence and wellbeing',
    blurb: 'Staying in charge of your life, relationships and mood.',
    categories: ['daily', 'wellbeing'],
  },
];

/** Static pages reachable by reference from content. */
export const STATIC_PAGES: Record<string, { url: string; title: string }> = {
  'symptoms-index': { url: '/symptoms', title: 'Symptom library' },
  'sources-list': { url: '/sources', title: 'Sources and research policy' },
  'symptom-tracker': { url: '/tools/tracker', title: 'Symptom tracker' },
  'report-generator': { url: '/tools/reports', title: 'Report generator' },
  'appointment-preparation': { url: '/tools/appointments', title: 'Appointment preparation' },
  privacy: { url: '/privacy', title: 'Privacy and your data' },
  dashboard: { url: '/dashboard', title: 'Your dashboard' },
  glossary: { url: '/glossary', title: 'Glossary' },
  urgent: { url: '/urgent', title: 'When to get urgent help' },
  accessibility: { url: '/accessibility', title: 'Accessibility statement' },
  disclaimer: { url: '/disclaimer', title: 'Medical disclaimer' },
  knowledge: { url: '/knowledge', title: 'Medical knowledge centre' },
  living: { url: '/living', title: 'Living with long-term symptoms' },
  benefits: { url: '/benefits', title: 'UK benefits and support' },
  family: { url: '/family', title: 'Family and carers' },
  'tools-hub': { url: '/tools', title: 'Personal health tools' },
  anatomy: { url: '/anatomy', title: 'Interactive ear explorer' },
  'nerve-anatomy': { url: '/anatomy/nerves', title: 'Facial and hearing nerves, explained' },
  'day-in-life': { url: '/day-in-life', title: 'A day living with Ramsay Hunt syndrome' },
  'recovery': { url: '/recovery', title: 'Recovery timeline, stage by stage' },
};

export interface ResolvedRef {
  url: string;
  title: string;
}

/**
 * Resolve any content reference (slug) to its page URL and title.
 * Returns null when the slug does not exist – callers should render plain
 * text instead of a broken link, and tests assert this never happens for
 * published content.
 */
export function resolveRef(slug: string): ResolvedRef | null {
  const knowledge = KNOWLEDGE_MAP[slug];
  if (knowledge) return { url: `/knowledge/${slug}`, title: knowledge.title };
  const symptom = SYMPTOM_MAP[slug];
  if (symptom) return { url: `/symptoms/${slug}`, title: symptom.title };
  const guide = GUIDE_MAP[slug];
  if (guide) return { url: `/living/${slug}`, title: guide.title };
  const benefit = BENEFITS_MAP[slug];
  if (benefit) return { url: `/benefits/${slug}`, title: benefit.title };
  const family = FAMILY_MAP[slug];
  if (family) return { url: `/family/${slug}`, title: family.title };
  const pathway = PATHWAY_MAP[slug];
  if (pathway) return { url: `/pathways/${slug}`, title: pathway.title };
  if (slug === URGENT.slug) return { url: '/urgent', title: URGENT.title };
  const stat = STATIC_PAGES[slug];
  if (stat) return stat;
  const glossaryTerm = GLOSSARY_MAP[slug];
  if (glossaryTerm) return { url: `/glossary#${glossaryTerm.slug}`, title: glossaryTerm.term };
  return null;
}

export type SearchDocType =
  | 'knowledge'
  | 'symptom'
  | 'guide'
  | 'benefit'
  | 'family'
  | 'pathway'
  | 'page'
  | 'glossary'
  | 'source';

export interface SearchDoc {
  title: string;
  url: string;
  type: SearchDocType;
  summary: string;
  /** Lowercased haystack for matching. */
  haystack: string;
}

function makeDoc(
  title: string,
  url: string,
  type: SearchDocType,
  summary: string,
  keywords: string[]
): SearchDoc {
  return {
    title,
    url,
    type,
    summary,
    haystack: `${title} ${summary} ${keywords.join(' ')}`.toLowerCase(),
  };
}

/** Full search index, built from all content modules. */
export const SEARCH_INDEX: SearchDoc[] = [
  ...KNOWLEDGE_TOPICS.map((t) => makeDoc(t.title, `/knowledge/${t.slug}`, 'knowledge', t.summary, t.keywords)),
  ...SYMPTOMS.map((t) => makeDoc(t.title, `/symptoms/${t.slug}`, 'symptom', t.summary, t.keywords)),
  ...GUIDES.map((g) => makeDoc(g.title, `/living/${g.slug}`, 'guide', g.summary, g.keywords)),
  ...BENEFITS.map((t) => makeDoc(t.title, `/benefits/${t.slug}`, 'benefit', t.summary, t.keywords)),
  ...FAMILY.map((t) => makeDoc(t.title, `/family/${t.slug}`, 'family', t.summary, t.keywords)),
  ...PATHWAYS.map((p) => makeDoc(p.title, `/pathways/${p.slug}`, 'pathway', p.blurb, [p.slug, p.title])),
  makeDoc('Symptom library', '/symptoms', 'page', 'Every symptom explained in one place.', ['symptoms', 'library', 'all symptoms']),
  makeDoc('Medical knowledge centre', '/knowledge', 'page', 'Understanding, diagnosis and treatment explained.', ['knowledge', 'library', 'medical']),
  makeDoc('Living with long-term symptoms', '/living', 'page', 'Practical guides for life after the acute illness.', ['living', 'long term', 'practical']),
  makeDoc('UK benefits and disability support', '/benefits', 'page', 'PIP, Universal Credit, assessments and workplace rights.', ['benefits', 'pip', 'universal credit', 'money']),
  makeDoc('Family, carers and children', '/family', 'page', 'Supporting someone with Ramsay Hunt syndrome.', ['family', 'carer', 'children', 'friends']),
  makeDoc('Get support with Ramsay Hunt syndrome', '/support', 'page', 'Crisis lines, Facial Palsy UK, RNID, Tinnitus UK, Changing Faces, work and money rights, carer support and local services.', ['support', 'help', 'helpline', 'charity', 'crisis', 'samaritans', 'facial palsy uk', 'rnid', 'tinnitus uk', 'changing faces', 'carers', 'money worries', 'not coping']),
  makeDoc('When to get urgent medical help', '/urgent', 'page', URGENT.summary, URGENT.keywords),
  makeDoc('Personal health tools', '/tools', 'page', 'Symptom tracker, reports and appointment preparation.', ['tools', 'tracker', 'reports', 'appointment']),
  makeDoc('Interactive ear explorer', '/anatomy', 'page', 'Explore the outer, middle and inner ear – with simple and detailed explanations.', ['anatomy', 'ear', 'explore', 'diagram', 'interactive ear anatomy']),
  makeDoc('Facial and hearing nerves, explained', '/anatomy/nerves', 'page', 'How the facial nerve (CN VII) and hearing nerve (CN VIII) run from the brain to the face.', ['anatomy', 'nerve', 'facial nerve', 'cranial nerve', 'geniculate', 'cn vii', 'cn viii']),
  makeDoc('A day living with Ramsay Hunt syndrome', '/day-in-life', 'page', 'Ten everyday situations and the hidden effort behind each.', ['day', 'daily life', 'everyday', 'hidden effort', 'normal life']),
  makeDoc('Recovery timeline, stage by stage', '/recovery', 'page', 'From the virus waking up through treatment, rehabilitation and long-term management.', ['recovery', 'timeline', 'stages', 'getting better', 'prognosis']),
  makeDoc('Symptom tracker', '/tools/tracker', 'page', 'Record daily symptoms on your device.', ['tracker', 'diary', 'record symptoms']),
  makeDoc('Report generator', '/tools/reports', 'page', 'Create documents from your own information.', ['reports', 'letters', 'summary']),
  makeDoc('Appointment preparation', '/tools/appointments', 'page', 'Build a checklist and printable summary.', ['appointment', 'checklist', 'prepare']),
  makeDoc('Your dashboard', '/dashboard', 'page', 'Saved progress, records and reminders.', ['dashboard', 'progress', 'saved']),
  makeDoc('Glossary', '/glossary', 'page', 'Plain-English definitions of medical terms.', ['glossary', 'terms', 'definitions']),
  makeDoc('Sources and research policy', '/sources', 'page', 'Every source behind this site and how we review content.', ['sources', 'references', 'evidence', 'research']),
  makeDoc('Privacy and your data', '/privacy', 'page', 'What is stored on your device and how to clear it.', ['privacy', 'data', 'storage', 'delete']),
  makeDoc('Accessibility statement', '/accessibility', 'page', 'Features and standards for access.', ['accessibility', 'wcag', 'a11y']),
  makeDoc('Medical disclaimer', '/disclaimer', 'page', 'Educational information, not medical advice.', ['disclaimer', 'advice', 'medical']),
  ...GLOSSARY.map((g) => makeDoc(g.term, `/glossary#${g.slug}`, 'glossary', g.definition, [g.term, g.slug])),
  ...SOURCES.map((s) => makeDoc(s.title, '/sources', 'source', `${s.org}. ${s.note ?? ''}`, [s.org, s.title])),
];

/** Client-side search: returns ranked matches for a query. */
export function searchDocs(query: string, limit = 30): SearchDoc[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const scored = SEARCH_INDEX.map((doc) => {
    let score = 0;
    for (const term of terms) {
      if (doc.title.toLowerCase().includes(term)) score += 10;
      if (doc.haystack.includes(term)) score += 3;
      // loose prefix match on words (helps with stems like "tinnit")
      const words = doc.haystack.split(/[^a-z0-9]+/);
      if (words.some((w) => w.startsWith(term) && term.length >= 4)) score += 2;
    }
    return { doc, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.doc);
}

/** All pathways (re-exported for convenience). */
export function getAllPathways(): Pathway[] {
  return PATHWAYS;
}
