/**
 * Symptom tracker: daily entries stored locally on the visitor's device.
 * Ratings are simple 0–4 scales recorded for the visitor's own records –
 * they are never converted into diagnoses or risk scores.
 */
import { loadJSON, saveJSON } from './storage';

export interface TrackerRatings {
  tinnitus: number;
  hearing: number;
  fatigue: number;
  sleep: number;
  dizziness: number;
  balance: number;
  headaches: number;
  pain: number;
  concentration: number;
  facial: number;
  activities: number;
}

export interface TrackerEntry {
  /** ISO date, yyyy-mm-dd (local). */
  date: string;
  ratings: Partial<TrackerRatings>;
  note?: string;
  updatedAt: string;
}

const KEY = 'tracker.entries';

export interface TrackerMetric {
  id: keyof TrackerRatings;
  label: string;
  lowLabel: string;
  highLabel: string;
  help: string;
}

/** The eleven tracked measures with plain-language anchors. */
export const TRACKER_METRICS: TrackerMetric[] = [
  { id: 'tinnitus', label: 'Tinnitus', lowLabel: 'Not noticeable', highLabel: 'Overwhelming', help: 'How loud or intrusive is the ringing or buzzing today?' },
  { id: 'hearing', label: 'Hearing difficulty', lowLabel: 'No problem', highLabel: 'Cannot manage', help: 'How much did hearing difficulty get in the way today?' },
  { id: 'fatigue', label: 'Fatigue', lowLabel: 'Fresh', highLabel: 'Completely drained', help: 'How tired did you feel, beyond normal effort?' },
  { id: 'sleep', label: 'Sleep quality', lowLabel: 'Rested', highLabel: 'Very poor', help: 'How well did you sleep last night?' },
  { id: 'dizziness', label: 'Dizziness', lowLabel: 'None', highLabel: 'Constant and severe', help: 'Any spinning, light-headedness or wooziness?' },
  { id: 'balance', label: 'Balance difficulty', lowLabel: 'Steady', highLabel: 'Cannot safely move', help: 'How unsteady did you feel on your feet?' },
  { id: 'headaches', label: 'Headaches', lowLabel: 'None', highLabel: 'Severe all day', help: 'Any headache or migraine today?' },
  { id: 'pain', label: 'Pain', lowLabel: 'No pain', highLabel: 'Severe', help: 'Ear, face or nerve pain today?' },
  { id: 'concentration', label: 'Concentration', lowLabel: 'Sharp', highLabel: 'Cannot focus', help: 'How well could you focus and follow things?' },
  { id: 'facial', label: 'Facial symptoms', lowLabel: 'No issue', highLabel: 'Very difficult', help: 'Facial weakness, tightness, eye or taste issues today?' },
  { id: 'activities', label: 'Everyday activities affected', lowLabel: 'None affected', highLabel: 'Most affected', help: 'How much did symptoms interfere with everyday tasks?' },
];

export function todayISODate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadEntries(): TrackerEntry[] {
  const entries = loadJSON<TrackerEntry[]>(KEY, []);
  return Array.isArray(entries) ? entries.slice().sort((a, b) => b.date.localeCompare(a.date)) : [];
}

export function saveEntry(entry: TrackerEntry): boolean {
  const entries = loadEntries().filter((e) => e.date !== entry.date);
  entries.push({ ...entry, updatedAt: new Date().toISOString() });
  entries.sort((a, b) => b.date.localeCompare(a.date));
  return saveJSON(KEY, entries);
}

export function deleteEntry(date: string): boolean {
  const entries = loadEntries().filter((e) => e.date !== date);
  return saveJSON(KEY, entries);
}

export function getEntry(date: string): TrackerEntry | undefined {
  return loadEntries().find((e) => e.date === date);
}

export function isSameISODate(date: string, ref = new Date()): boolean {
  const y = ref.getFullYear();
  const m = String(ref.getMonth() + 1).padStart(2, '0');
  const day = String(ref.getDate()).padStart(2, '0');
  return date === `${y}-${m}-${day}`;
}

export interface WeekSummary {
  days: number;
  averages: Partial<Record<keyof TrackerRatings, number>>;
  /** Average of all rated metrics across the week. */
  overall: number | null;
}

/** Weekly averages across the most recent `weekOffset` (0 = current week). */
export function summariseWeek(entries: TrackerEntry[], weekOffset = 0): WeekSummary {
  const now = new Date();
  const dayOfWeek = (now.getDay() + 6) % 7; // Monday = 0
  const start = new Date(now);
  start.setDate(now.getDate() - dayOfWeek + weekOffset * 7); // Monday of that week
  const end = new Date(start);
  end.setDate(start.getDate() + 6); // Sunday
  const iso = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const inWeek = entries.filter((e) => e.date >= iso(start) && e.date <= iso(end));
  const averages: WeekSummary['averages'] = {};
  let overallSum = 0;
  let overallCount = 0;
  for (const metric of TRACKER_METRICS) {
    const values = inWeek
      .map((e) => e.ratings[metric.id])
      .filter((v): v is number => typeof v === 'number');
    if (values.length > 0) {
      const avg = values.reduce((a, b) => a + b, 0) / values.length;
      averages[metric.id] = Math.round(avg * 10) / 10;
      overallSum += avg;
      overallCount++;
    }
  }
  return {
    days: inWeek.length,
    averages,
    overall: overallCount > 0 ? Math.round((overallSum / overallCount) * 10) / 10 : null,
  };
}

/** Compare two dates' entries metric by metric. */
export function compareDates(
  entries: TrackerEntry[],
  a: string,
  b: string
): { metric: keyof TrackerRatings; a: number; b: number; delta: number }[] {
  const ea = entries.find((e) => e.date === a);
  const eb = entries.find((e) => e.date === b);
  const out: { metric: keyof TrackerRatings; a: number; b: number; delta: number }[] = [];
  for (const m of TRACKER_METRICS) {
    const va = ea?.ratings[m.id];
    const vb = eb?.ratings[m.id];
    if (typeof va === 'number' && typeof vb === 'number') {
      out.push({ metric: m.id, a: va, b: vb, delta: vb - va });
    }
  }
  return out;
}

export function entriesToCSV(entries: TrackerEntry[]): string {
  const header = ['date', ...TRACKER_METRICS.map((m) => m.id), 'note'];
  const rows = entries.map((e) => {
    const cells = [
      e.date,
      ...TRACKER_METRICS.map((m) => {
        const v = e.ratings[m.id];
        return typeof v === 'number' ? String(v) : '';
      }),
      (e.note ?? '').replace(/"/g, '""'),
    ];
    return cells.map((c) => (/[",\n]/.test(c) ? `"${c}"` : c)).join(',');
  });
  return [header.join(','), ...rows].join('\n');
}
