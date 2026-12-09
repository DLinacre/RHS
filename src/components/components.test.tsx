import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentRenderer, blocksToText } from './ContentRenderer';
import { Quiz } from './Quiz';
import { ReadAloud } from './ReadAloud';
import { ReadingLevelControl } from './ReadingLevelControl';
import { TopicView } from './TopicView';
import { SYMPTOM_MAP, KNOWLEDGE_MAP } from '@/content';
import { TrackerApp } from './TrackerApp';
import { AppointmentApp } from './AppointmentApp';
import { ReportApp } from './ReportApp';

beforeEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('ContentRenderer', () => {
  it('renders every block type with the right labels', () => {
    render(
      <ContentRenderer
        blocks={[
          { t: 'p', text: 'A paragraph.' },
          { t: 'h3', text: 'A heading' },
          { t: 'ul', items: ['One', 'Two'] },
          { t: 'ol', items: ['First', 'Second'] },
          { t: 'why', text: 'Because nerves.' },
          { t: 'everyday', text: 'It affects shopping.' },
          { t: 'ask', items: ['Should I be referred?'] },
          { t: 'note', text: 'Worth knowing.' },
          { t: 'urgent', text: 'Call 999 if FAST signs.' },
          { t: 'quote', text: 'A quotation.' },
        ]}
      />
    );
    expect(screen.getByText('A paragraph.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'A heading' })).toBeInTheDocument();
    expect(screen.getByText('One')).toBeInTheDocument();
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Why does this happen?')).toBeInTheDocument();
    expect(screen.getByText('What does this mean for everyday life?')).toBeInTheDocument();
    expect(screen.getByText('What should I ask my doctor?')).toBeInTheDocument();
    expect(screen.getByText('Good to know')).toBeInTheDocument();
    expect(screen.getByText('Urgent')).toBeInTheDocument();
    expect(screen.getByText('A quotation.')).toBeInTheDocument();
  });

  it('links glossary terms and falls back to plain text for unknown references', () => {
    render(
      <ContentRenderer
        blocks={[{ t: 'p', text: 'The [[tinnitus]] is loud and [[missing-term-here]] stays text.' }]}
      />
    );
    const glossaryLink = screen.getByRole('link', { name: 'tinnitus' });
    expect(glossaryLink.getAttribute('href')).toBe('/glossary#tinnitus');
    // Unknown reference must NOT become a broken link.
    expect(screen.queryByRole('link', { name: 'missing-term-here' })).toBeNull();
    expect(screen.getByText(/missing-term-here/)).toBeInTheDocument();
  });

  it('supports pipe labels and bold text', () => {
    render(<ContentRenderer blocks={[{ t: 'p', text: '[[ramsay-hunt-syndrome|the condition]] and **bold**.' }]} />);
    const link = screen.getByRole('link', { name: 'the condition' });
    expect(link.getAttribute('href')).toBe('/glossary#ramsay-hunt-syndrome');
    expect(screen.getByText('bold')).toBeInTheDocument();
  });

  it('converts blocks to readable plain text for read-aloud', () => {
    const text = blocksToText([
      { t: 'p', text: 'Hello world.' },
      { t: 'why', text: 'Nerves swell.' },
      { t: 'ul', items: ['A', 'B'] },
    ]);
    expect(text).toContain('Hello world.');
    expect(text).toContain('Why does this happen? Nerves swell.');
    expect(text).toContain('- A');
  });
});

describe('ReadingLevelControl', () => {
  it('reports level changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ReadingLevelControl level="quick" onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'More detail' }));
    expect(onChange).toHaveBeenCalledWith('detail');
  });
});

describe('TopicView', () => {
  const topic = SYMPTOM_MAP['tinnitus'];

  it('shows review date, sources and reading levels', () => {
    render(<TopicView topic={topic} />);
    expect(screen.getByRole('button', { name: 'Quick explanation' })).toBeInTheDocument();
    expect(screen.getByText(/Information reviewed on/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Tinnitus/ }).length).toBeGreaterThan(0);
  });

  it('shows more content as the reading level increases', async () => {
    const user = userEvent.setup();
    render(<TopicView topic={topic} initialLevel="quick" />);
    const quickLength = document.querySelectorAll('.article p, .article ul, .article ol').length;
    await user.click(screen.getByRole('button', { name: 'More detail' }));
    const detailLength = document.querySelectorAll('.article p, .article ul, .article ol').length;
    expect(detailLength).toBeGreaterThan(quickLength);
  });
});

describe('Quiz', () => {
  const questions = [
    {
      id: 'q1',
      question: 'What protects the eye?',
      options: ['Lubrication and taping', 'Doing nothing', 'Avoiding doctors'],
      correct: 0,
      explain: 'Eye protection is the single most important self-care step after facial weakness.',
    },
  ];

  it('gives friendly feedback after answering and never blocks retries elsewhere', async () => {
    const user = userEvent.setup();
    render(<Quiz questions={questions} />);
    await user.click(screen.getByRole('button', { name: /Avoiding doctors/ }));
    expect(screen.getByText(/Not quite/)).toBeInTheDocument();
    expect(screen.getByText(/Eye protection is the single most important/)).toBeInTheDocument();
    // Options lock after answering, but feedback stays visible.
    expect(screen.getByRole('button', { name: /Avoiding doctors/ })).toBeDisabled();
  });

  it('confirms correct answers positively', async () => {
    const user = userEvent.setup();
    render(<Quiz questions={questions} />);
    await user.click(screen.getByRole('button', { name: /Lubrication and taping/ }));
    expect(screen.getByText(/Yes, that’s right/)).toBeInTheDocument();
  });
});

describe('ReadAloud', () => {
  it('never speaks automatically and exposes play, pause and stop', () => {
    const speak = vi.fn();
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { speak, cancel: vi.fn(), pause: vi.fn(), resume: vi.fn(), paused: false },
    });
    render(<ReadAloud text="Some article text." />);
    expect(speak).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /Play/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Stop/ })).toBeInTheDocument();
    expect(screen.getByText(/Not reading/)).toBeInTheDocument();
  });

  it('starts speaking only when Play is pressed', async () => {
    const user = userEvent.setup();
    const speak = vi.fn();
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { speak, cancel: vi.fn(), pause: vi.fn(), resume: vi.fn(), paused: false },
    });
    render(<ReadAloud text="Article text to read aloud." />);
    await user.click(screen.getByRole('button', { name: /Play/ }));
    expect(speak).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Reading/)).toBeInTheDocument();
  });

  it('explains clearly when speech synthesis is unavailable', () => {
    const originalSpeech = window.speechSynthesis;
    const originalUtterance = window.SpeechSynthesisUtterance;
    // Simulate a browser without speech synthesis.
    delete (window as { speechSynthesis?: unknown }).speechSynthesis;
    delete (window as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance;
    render(<ReadAloud text="Text." />);
    expect(screen.getByText(/Read-aloud is not available in this browser/)).toBeInTheDocument();
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: originalSpeech });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      configurable: true,
      value: originalUtterance,
    });
  });
});

describe('TrackerApp', () => {
  it('shows the empty state before any data exists', () => {
    render(<TrackerApp />);
    expect(screen.getByText('No data recorded yet.')).toBeInTheDocument();
  });

  it('saves a day, shows it in history, then deletes it', async () => {
    const user = userEvent.setup();
    render(<TrackerApp />);
    await user.click(screen.getByRole('button', { name: 'Save this day' }));
    await waitFor(() => expect(screen.getByText(/Saved for/)).toBeInTheDocument());

    // The entry now appears in history with a delete control.
    const history = screen.getByRole('region', { name: /History/ });
    expect(within(history).getByRole('button', { name: 'Delete' })).toBeInTheDocument();

    vi.spyOn(window, 'confirm').mockReturnValue(true);
    await user.click(within(history).getByRole('button', { name: 'Delete' }));
    await waitFor(() =>
      expect(screen.getByText('No data recorded yet.')).toBeInTheDocument()
    );
  });

  it('persists entries across remounts (page refresh survival)', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<TrackerApp />);
    await user.click(screen.getByRole('button', { name: 'Save this day' }));
    await waitFor(() => expect(screen.getByText(/Saved for/)).toBeInTheDocument());
    unmount();

    render(<TrackerApp />);
    await waitFor(() => {
      const history = screen.getByRole('region', { name: /History/ });
      expect(within(history).getByRole('button', { name: 'Edit' })).toBeInTheDocument();
    });
  });
});

describe('AppointmentApp', () => {
  it('generates a summary from ticked selections', async () => {
    const user = userEvent.setup();
    render(<AppointmentApp />);
    await user.click(screen.getByRole('checkbox', { name: /Tinnitus \(ringing, buzzing\)/ }));
    await user.click(
      screen.getByRole('checkbox', { name: /Do I need a hearing test now/ })
    );
    await user.click(screen.getByRole('button', { name: 'Generate appointment summary' }));
    expect(await screen.findByText(/APPOINTMENT PREPARATION SUMMARY/)).toBeInTheDocument();
    const pre = document.querySelector('pre');
    expect(pre).not.toBeNull();
    expect(pre!.textContent).toContain('Tinnitus (ringing, buzzing)');
    expect(pre!.textContent).toContain('Do I need a hearing test now');
  });
});

describe('ReportApp', () => {
  it('generates a document containing only entered information', async () => {
    const user = userEvent.setup();
    render(<ReportApp />);
    await user.click(screen.getByRole('checkbox', { name: 'Tinnitus' }));
    await user.type(screen.getByLabelText('How often do they occur?'), 'every evening');
    await user.click(screen.getByRole('button', { name: 'Generate document' }));
    const output = screen.getByLabelText(/Edit before you use it/) as HTMLTextAreaElement;
    expect(output.value).toContain('Tinnitus');
    expect(output.value).toContain('every evening');
    expect(output.value).not.toContain('undefined');
    // Untouched answers stay as em dashes — never invented.
    expect(output.value).toContain('—');
  });

  it('switches document types', async () => {
    const user = userEvent.setup();
    render(<ReportApp />);
    await user.selectOptions(screen.getByLabelText('Report type'), 'personal-statement');
    await user.click(screen.getByRole('button', { name: 'Generate document' }));
    const output = screen.getByLabelText(/Edit before you use it/) as HTMLTextAreaElement;
    expect(output.value).toContain('PERSONAL STATEMENT');
  });
});

describe('knowledge content spot-checks', () => {
  it('covers the core knowledge topics from the specification', () => {
    expect(KNOWLEDGE_MAP['what-is-ramsay-hunt-syndrome']).toBeTruthy();
    expect(KNOWLEDGE_MAP['early-signs']).toBeTruthy();
    expect(KNOWLEDGE_MAP['diagnosis']).toBeTruthy();
    expect(KNOWLEDGE_MAP['treatments-explained']).toBeTruthy();
    expect(KNOWLEDGE_MAP['recovery-timeline']).toBeTruthy();
    expect(KNOWLEDGE_MAP['what-we-know-and-dont-know']).toBeTruthy();
  });
});
