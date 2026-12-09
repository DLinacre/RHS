import { beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import axe, { type AxeResults } from 'axe-core';
import { ContentRenderer } from '@/components/ContentRenderer';
import { Quiz } from '@/components/Quiz';
import { ReadingLevelControl } from '@/components/ReadingLevelControl';
import { ReadAloud } from '@/components/ReadAloud';
import { TrackerApp } from '@/components/TrackerApp';
import { AppointmentApp } from '@/components/AppointmentApp';
import { ReportApp } from '@/components/ReportApp';
import { SYMPTOM_MAP } from '@/content';

beforeEach(() => {
  window.localStorage.clear();
});

async function expectNoViolations(container: Element, label: string): Promise<void> {
  const results: AxeResults = await axe.run(container, {
    // jsdom cannot compute real colour contrast; it is checked manually
    // against the design tokens instead.
    rules: { 'color-contrast': { enabled: false } },
  });
  const violations = results.violations.map(
    (v) => `${v.id}: ${v.help} (${v.nodes.length} node${v.nodes.length > 1 ? 's' : ''})`
  );
  expect(violations, `${label} accessibility violations`).toEqual([]);
}

describe('accessibility (axe-core)', () => {
  it('symptom article content passes', async () => {
    const { container } = render(<ContentRenderer blocks={SYMPTOM_MAP['tinnitus'].plain} />);
    await expectNoViolations(container, 'ContentRenderer');
  });

  it('quiz passes', async () => {
    const { container } = render(
      <Quiz
        questions={[
          {
            id: 'a1',
            question: 'Does this quiz pass accessibility checks?',
            options: ['It should', 'It must not'],
            correct: 0,
            explain: 'Both answers are accepted as learning; only one is marked correct here.',
          },
        ]}
      />
    );
    await expectNoViolations(container, 'Quiz');
  });

  it('reading level control passes', async () => {
    const { container } = render(<ReadingLevelControl level="plain" onChange={() => {}} />);
    await expectNoViolations(container, 'ReadingLevelControl');
  });

  it('read-aloud controls pass', async () => {
    const { container } = render(<ReadAloud text="Text to read." />);
    await expectNoViolations(container, 'ReadAloud');
  });

  it('symptom tracker passes', async () => {
    const { container } = render(<TrackerApp />);
    await expectNoViolations(container, 'TrackerApp');
  });

  it('appointment assistant passes', async () => {
    const { container } = render(<AppointmentApp />);
    await expectNoViolations(container, 'AppointmentApp');
  });

  it('report generator passes', async () => {
    const { container } = render(<ReportApp />);
    await expectNoViolations(container, 'ReportApp');
  });
});
