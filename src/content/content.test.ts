import { describe, expect, it } from 'vitest';
import {
  BENEFITS_TOPICS,
  FAMILY_TOPICS,
  GLOSSARY,
  GUIDES,
  KNOWLEDGE_TOPICS,
  PATHWAYS,
  SEARCH_INDEX,
  SOURCE_MAP,
  SYMPTOMS,
  URGENT,
  resolveRef,
  searchDocs,
} from './index';
import type { Block, Topic } from './types';

function allBlocks(topic: Topic): Block[] {
  return [...topic.quick, ...topic.plain, ...topic.detail];
}

function extractRefs(blocks: Block[]): string[] {
  const refs: string[] = [];
  const re = /\[\[([^\]|]+?)(?:\|[^\]]+?)?\]\]/g;
  const walk = (text: string) => {
    let m: RegExpExecArray | null;
    re.lastIndex = 0;
    while ((m = re.exec(text)) !== null) refs.push(m[1].trim().toLowerCase().replace(/\s+/g, '-'));
  };
  for (const b of blocks) {
    switch (b.t) {
      case 'p':
      case 'h3':
      case 'why':
      case 'everyday':
      case 'note':
      case 'urgent':
      case 'quote':
        walk(b.text);
        break;
      case 'ul':
      case 'ol':
      case 'ask':
        b.items.forEach(walk);
        break;
    }
  }
  return refs;
}

const ALL_TOPICS: Topic[] = [
  ...KNOWLEDGE_TOPICS,
  ...SYMPTOMS,
  ...GUIDES,
  ...BENEFITS_TOPICS,
  ...FAMILY_TOPICS,
  URGENT,
];

describe('content integrity', () => {
  it('has no duplicate slugs across content libraries', () => {
    const slugs = ALL_TOPICS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('every topic has a summary, review date and at least one block at each core level', () => {
    for (const topic of ALL_TOPICS) {
      expect(topic.title.length, topic.slug).toBeGreaterThan(0);
      expect(topic.summary.length, topic.slug).toBeGreaterThan(10);
      expect(topic.reviewed, topic.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(topic.quick.length, `${topic.slug} quick`).toBeGreaterThan(0);
      expect(topic.plain.length, `${topic.slug} plain`).toBeGreaterThan(0);
    }
  });

  it('every cited source exists in the sources registry', () => {
    for (const topic of ALL_TOPICS) {
      for (const id of topic.sources) {
        expect(SOURCE_MAP[id], `${topic.slug} cites unknown source ${id}`).toBeTruthy();
      }
    }
  });

  it('every source has a working-shaped https URL and an organisation', () => {
    for (const source of Object.values(SOURCE_MAP)) {
      expect(source.org.length).toBeGreaterThan(0);
      expect(source.url).toMatch(/^https:\/\/[a-z0-9.-]+\./i);
    }
  });

  it('every [[inline reference]] in the content resolves to a real page or glossary term', () => {
    for (const topic of ALL_TOPICS) {
      for (const ref of extractRefs(allBlocks(topic))) {
        expect(resolveRef(ref), `${topic.slug} references missing target [[${ref}]]`).not.toBeNull();
      }
    }
  });

  it('every related link on every topic resolves', () => {
    for (const topic of ALL_TOPICS) {
      for (const rel of topic.related ?? []) {
        expect(resolveRef(rel), `${topic.slug} related → missing ${rel}`).not.toBeNull();
      }
    }
  });

  it('every pathway step ref resolves and steps carry content or a resolvable ref', () => {
    for (const pathway of PATHWAYS) {
      expect(pathway.steps.length).toBeGreaterThanOrEqual(3);
      for (const step of pathway.steps) {
        expect(step.title.length).toBeGreaterThan(0);
        if (step.ref) {
          expect(resolveRef(step.ref), `${pathway.slug}/${step.slug} → missing ${step.ref}`).not.toBeNull();
        } else {
          expect(step.topic, `${pathway.slug}/${step.slug} has neither ref nor topic`).toBeTruthy();
        }
      }
      expect(pathway.quiz.length).toBeGreaterThanOrEqual(3);
      for (const q of pathway.quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
        expect(q.explain.length).toBeGreaterThan(20);
      }
    }
  });

  it('symptom pages carry all eight required sections', () => {
    for (const symptom of SYMPTOMS) {
      const headings = symptom.plain.filter((b) => b.t === 'h3').map((b) => (b as { text: string }).text);
      expect(headings.length, symptom.slug).toBeGreaterThanOrEqual(8);
      expect(headings[0], symptom.slug).toContain('1.');
      expect(headings[7], symptom.slug).toContain('8.');
      expect(symptom.urgent, `${symptom.slug} must explain when it may need urgent assessment`).toBeTruthy();
    }
  });

  it('every pathway option from the specification exists', () => {
    const titles = PATHWAYS.map((p) => p.title);
    expect(titles).toContain("I've just been diagnosed.");
    expect(titles).toContain('I want to understand what happened to me.');
    expect(titles).toContain('I have constant tinnitus.');
    expect(titles).toContain("I'm a family member or carer.");
    expect(titles).toContain('I just want to learn more.');
    expect(PATHWAYS).toHaveLength(12);
  });

  it('glossary has unique slugs and meaningful definitions', () => {
    const slugs = GLOSSARY.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const g of GLOSSARY) {
      expect(g.definition.length, g.slug).toBeGreaterThan(30);
    }
  });
});

describe('search', () => {
  it('finds relevant results for common queries', () => {
    const tinnitus = searchDocs('tinnitus');
    expect(tinnitus.length).toBeGreaterThan(0);
    expect(tinnitus.some((r) => r.title.toLowerCase().includes('tinnitus'))).toBe(true);

    const pip = searchDocs('PIP benefit');
    expect(pip.some((r) => r.url.includes('/benefits/'))).toBe(true);

    const eye = searchDocs('eye protection');
    expect(eye.some((r) => r.url.includes('eye-care') || r.title.toLowerCase().includes('eye'))).toBe(true);
  });

  it('returns nothing for an empty query and no nonsense for gibberish', () => {
    expect(searchDocs('')).toEqual([]);
    expect(searchDocs('   ')).toEqual([]);
    expect(searchDocs('xyzzyplughnotathing')).toEqual([]);
  });

  it('indexes every content library', () => {
    const urls = new Set(SEARCH_INDEX.map((d) => d.url));
    expect([...urls].some((u) => u.startsWith('/knowledge/'))).toBe(true);
    expect([...urls].some((u) => u.startsWith('/symptoms/'))).toBe(true);
    expect([...urls].some((u) => u.startsWith('/living/'))).toBe(true);
    expect([...urls].some((u) => u.startsWith('/benefits/'))).toBe(true);
    expect([...urls].some((u) => u.startsWith('/pathways/'))).toBe(true);
    expect([...urls].some((u) => u.startsWith('/glossary'))).toBe(true);
  });
});
