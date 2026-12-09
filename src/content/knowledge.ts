import type { Topic } from './types';
import { KNOWLEDGE_A } from './knowledge-a';
import { KNOWLEDGE_B } from './knowledge-b';
import { KNOWLEDGE_C } from './knowledge-c';

export const KNOWLEDGE_TOPICS: Topic[] = [
  ...KNOWLEDGE_A,
  ...KNOWLEDGE_B,
  ...KNOWLEDGE_C,
];

export const KNOWLEDGE_MAP: Record<string, Topic> = Object.fromEntries(
  KNOWLEDGE_TOPICS.map((t) => [t.slug, t])
);

/** Hub ordering for the medical knowledge centre. */
export const KNOWLEDGE_SECTIONS: { heading: string; blurb: string; slugs: string[] }[] = [
  {
    heading: 'Understanding Ramsay Hunt syndrome',
    blurb: 'What the condition is, how the virus works, and how it differs from similar problems.',
    slugs: [
      'what-is-ramsay-hunt-syndrome',
      'how-the-virus-reactivates',
      'the-facial-nerve',
      'hearing-and-balance',
      'rhs-vs-bells-palsy',
    ],
  },
  {
    heading: 'Early symptoms and diagnosis',
    blurb: 'What to look for, how doctors confirm the diagnosis, and why timing matters.',
    slugs: ['early-signs', 'diagnosis', 'other-conditions-doctors-check', 'why-timely-assessment'],
  },
  {
    heading: 'Treatment and recovery',
    blurb: 'Medicines, eye care, pain, rehabilitation – and an honest view of the evidence.',
    slugs: [
      'treatments-explained',
      'eye-care',
      'managing-pain',
      'hearing-treatment-rehab',
      'facial-rehabilitation',
      'recovery-timeline',
      'factors-influencing-recovery',
      'why-symptoms-persist',
      'what-we-know-and-dont-know',
    ],
  },
];
