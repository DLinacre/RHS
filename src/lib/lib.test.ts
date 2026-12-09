import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearAllAppData,
  exportAllAppData,
  listStoredEntries,
  loadJSON,
  saveJSON,
} from './storage';
import {
  TRACKER_METRICS,
  deleteEntry,
  entriesToCSV,
  loadEntries,
  saveEntry,
  summariseWeek,
  type TrackerEntry,
} from './tracker';
import {
  EMPTY_ANSWERS,
  REPORT_TYPES,
  clearDraft,
  generateReport,
  loadDraft,
  saveDraft,
} from './reports';
import {
  EMPTY_SELECTION,
  buildSummary,
  loadSelection,
  saveSelection,
} from './appointments';
import {
  loadProgress,
  markStepViewed,
  pathwayProgress,
} from './progress';

beforeEach(() => {
  window.localStorage.clear();
});

describe('storage', () => {
  it('round-trips JSON and clears only app keys', () => {
    expect(saveJSON('test-key', { a: 1 })).toBe(true);
    expect(loadJSON('test-key', null)).toEqual({ a: 1 });
    window.localStorage.setItem('foreign.key', 'x');
    const removed = clearAllAppData();
    expect(removed).toBeGreaterThanOrEqual(1);
    expect(loadJSON('test-key', null)).toBeNull();
    expect(window.localStorage.getItem('foreign.key')).toBe('x');
  });

  it('lists stored entries with sizes', () => {
    saveJSON('alpha', 'hello');
    const entries = listStoredEntries();
    expect(entries.some((e) => e.key === 'alpha')).toBe(true);
    expect(entries.find((e) => e.key === 'alpha')!.bytes).toBeGreaterThan(0);
  });

  it('exports all app data as JSON', () => {
    saveJSON('reports.saved', [{ id: 'r1' }]);
    const data = exportAllAppData();
    expect(data['reports.saved']).toEqual([{ id: 'r1' }]);
  });

  it('survives corrupted data gracefully', () => {
    window.localStorage.setItem('rhs.broken', '{not json');
    expect(loadJSON('broken', 'fallback')).toBe('fallback');
  });
});

describe('symptom tracker', () => {
  const entry = (date: string, pain: number): TrackerEntry => ({
    date,
    ratings: { pain },
    updatedAt: new Date().toISOString(),
  });

  it('saves, loads, edits and deletes entries', () => {
    saveEntry(entry('2026-12-01', 3));
    saveEntry(entry('2026-12-02', 1));
    expect(loadEntries()).toHaveLength(2);

    saveEntry(entry('2026-12-02', 0)); // edit same date
    const loaded = loadEntries();
    expect(loaded).toHaveLength(2);
    expect(loaded.find((e) => e.date === '2026-12-02')!.ratings.pain).toBe(0);

    deleteEntry('2026-12-01');
    expect(loadEntries().map((e) => e.date)).toEqual(['2026-12-02']);
  });

  it('keeps entries sorted newest first', () => {
    saveEntry(entry('2026-11-30', 2));
    saveEntry(entry('2026-12-05', 2));
    expect(loadEntries()[0].date).toBe('2026-12-05');
  });

  it('produces weekly averages for the current week', () => {
    const today = new Date();
    const iso = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const entries: TrackerEntry[] = [
      { date: iso(today), ratings: { pain: 4 }, updatedAt: '' },
      { date: iso(yesterday), ratings: { pain: 2 }, updatedAt: '' },
    ];
    const summary = summariseWeek(entries, 0);
    expect(summary.days).toBe(2);
    expect(summary.averages.pain).toBe(3);
    expect(summary.overall).toBe(3);
  });

  it('exports valid CSV with a header and note escaping', () => {
    const csv = entriesToCSV([
      { date: '2026-12-01', ratings: { pain: 2 }, note: 'He said "hello", then left', updatedAt: '' },
    ]);
    const lines = csv.split('\n');
    expect(lines[0]).toContain('date');
    expect(lines[0]).toContain('pain');
    expect(lines[1]).toContain('"He said ""hello"", then left"');
    expect(csv.split('\n')).toHaveLength(2);
  });

  it('defines eleven metrics with plain-language labels', () => {
    expect(TRACKER_METRICS).toHaveLength(11);
    for (const m of TRACKER_METRICS) {
      expect(m.label.length).toBeGreaterThan(0);
      expect(m.help.length).toBeGreaterThan(10);
    }
  });
});

describe('report generator', () => {
  it('includes only what the user typed and dashes for the rest', () => {
    const text = generateReport('gp-appointment', { ...EMPTY_ANSWERS, conditions: ['Tinnitus'] });
    expect(text).toContain('Tinnitus');
    expect(text).toContain('—'); // untouched fields
    expect(text).not.toContain('undefined');
    expect(text).not.toContain('null');
  });

  it('never invents a symptom the user did not select', () => {
    const text = generateReport('personal-statement', {
      ...EMPTY_ANSWERS,
      conditions: ['Fatigue and reduced stamina'],
      dailyImpact: 'I need to rest after shopping.',
    });
    expect(text).toContain('Fatigue and reduced stamina');
    expect(text).toContain('I need to rest after shopping.');
    expect(text).not.toMatch(/hearing aid/i);
    expect(text).not.toMatch(/diagnosed with/i);
  });

  it('produces distinct documents for each report type', () => {
    const outputs = new Set(
      REPORT_TYPES.map((r) => generateReport(r.id, { ...EMPTY_ANSWERS, conditions: ['Tinnitus'] }))
    );
    expect(outputs.size).toBe(REPORT_TYPES.length);
  });

  it('saves and reloads a draft', () => {
    saveDraft('symptom-summary', { ...EMPTY_ANSWERS, frequency: 'daily' });
    const draft = loadDraft();
    expect(draft.type).toBe('symptom-summary');
    expect(draft.answers.frequency).toBe('daily');
    clearDraft();
    expect(loadDraft().answers.frequency).toBe('');
  });
});

describe('appointment assistant', () => {
  it('builds a summary containing every selection', () => {
    const selection = {
      ...EMPTY_SELECTION,
      when: '18 December, 10:40am',
      who: 'GP',
      symptoms: ['Tinnitus (ringing, buzzing)'],
      questions: ['Do I need a hearing test now – and when should it be repeated?'],
      records: ['Symptom tracker printout or export'],
      treatments: ['Eye drops / ointment'],
      difficulties: ['People think I am fine because I look fine'],
    };
    const summary = buildSummary(selection);
    expect(summary).toContain('18 December, 10:40am');
    expect(summary).toContain('GP');
    expect(summary).toContain('Tinnitus (ringing, buzzing)');
    expect(summary).toContain('Do I need a hearing test now');
    expect(summary).toContain('Symptom tracker printout');
    expect(summary).toContain('Eye drops / ointment');
    expect(summary).toContain('People think I am fine');
    expect(summary).toContain('APPOINTMENT PREPARATION SUMMARY');
  });

  it('marks unselected sections clearly instead of hiding them', () => {
    const summary = buildSummary(EMPTY_SELECTION);
    expect(summary).toContain('– not selected –');
  });

  it('persists selections locally', () => {
    saveSelection({ ...EMPTY_SELECTION, symptoms: ['Dizziness or vertigo'] });
    expect(loadSelection().symptoms).toEqual(['Dizziness or vertigo']);
  });
});

describe('learning progress', () => {
  it('records viewed steps and reports percentages', () => {
    markStepViewed('just-diagnosed', 'step-1');
    markStepViewed('just-diagnosed', 'step-2');
    const progress = pathwayProgress('just-diagnosed', 5);
    expect(progress.viewed).toBe(2);
    expect(progress.percent).toBe(40);
    expect(loadProgress()['just-diagnosed'].stepsViewed).toContain('step-1');
  });

  it('does not duplicate entries', () => {
    markStepViewed('x', 'a');
    markStepViewed('x', 'a');
    expect(pathwayProgress('x', 3).viewed).toBe(1);
  });
});
