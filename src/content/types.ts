// Shared content types for the Ramsay Hunt Understanding Hub.

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'why'; text: string }
  | { t: 'everyday'; text: string }
  | { t: 'ask'; items: string[] }
  | { t: 'note'; text: string }
  | { t: 'urgent'; text: string }
  | { t: 'quote'; text: string };

export type IllustrationId =
  | 'ear-anatomy'
  | 'nerve-path'
  | 'hearing-pathway'
  | 'balance-system'
  | 'tinnitus'
  | 'hearing-loss'
  | 'facial-movement'
  | 'eye-closure'
  | 'synkinesis'
  | 'nerve-damage'
  | 'hyperacusis-ldl'
  | 'ramsay-hunt-signs';

/** A piece of health information available at three reading depths. */
export interface Topic {
  slug: string;
  title: string;
  summary: string;
  /** Optional original illustration shown at the top of the topic. */
  figure?: IllustrationId;
  /** Extra words people might search for. */
  keywords: string[];
  /** Source ids from the sources registry reviewed for this topic. */
  sources: string[];
  /** ISO date the content was last reviewed against the sources. */
  reviewed: string;
  /** The essential information in a few sentences. */
  quick: Block[];
  /** A straightforward explanation in plain English. */
  plain: Block[];
  /** A deeper explanation for people who want the science. */
  detail: Block[];
  /** Optional urgent-signs callout shown on the page. */
  urgent?: string;
  /** Slugs of related topics, symptoms or pathways. */
  related?: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  /** Index of the correct answer. */
  correct: number;
  /** Friendly explanation shown after answering. */
  explain: string;
}

export interface PathwayStep {
  slug: string;
  title: string;
  /** Short line describing the step on the pathway overview. */
  blurb: string;
  /** Slug of an existing topic, guide, symptom or page this step teaches. */
  ref?: string;
  /** Alternatively, a topic written specifically for this step. */
  topic?: Topic;
}

export interface Pathway {
  slug: string;
  /** The option shown on the starting page, e.g. "I've just been diagnosed." */
  title: string;
  blurb: string;
  icon: string;
  steps: PathwayStep[];
  /** Short friendly knowledge check shown at the end of the pathway. */
  quiz: QuizQuestion[];
}

export interface Guide extends Topic {
  /** Category used to group the long-term living centre. */
  category: 'hearing' | 'balance' | 'face' | 'energy' | 'pain' | 'wellbeing' | 'daily';
}

export interface Source {
  id: string;
  org: string;
  title: string;
  url: string;
  kind: 'guidance' | 'reference' | 'support' | 'research';
  note?: string;
}

export interface GlossaryTerm {
  term: string;
  slug: string;
  definition: string;
}

export type ReadingLevel = 'quick' | 'plain' | 'detail';
