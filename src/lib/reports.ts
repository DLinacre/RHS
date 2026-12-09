/**
 * Personal report generator: guided questions → editable documents.
 * Generated text uses ONLY the information the visitor entered – the
 * generator never invents symptoms, dates or history.
 */
import { loadJSON, saveJSON } from './storage';

export type ReportType =
  | 'gp-appointment'
  | 'medical-history'
  | 'symptom-summary'
  | 'functional-difficulties'
  | 'disability-assessment'
  | 'personal-statement';

export interface ReportInfo {
  id: ReportType;
  title: string;
  purpose: string;
}

export const REPORT_TYPES: ReportInfo[] = [
  {
    id: 'gp-appointment',
    title: 'GP appointment summary',
    purpose: 'A short, structured summary to hand to your GP at the start of an appointment.',
  },
  {
    id: 'medical-history',
    title: 'Medical history summary',
    purpose: 'A timeline of your condition, appointments, tests and treatments in one place.',
  },
  {
    id: 'symptom-summary',
    title: 'Symptom and complication summary',
    purpose: 'What symptoms you have, when they started, how they behave and what you have tried.',
  },
  {
    id: 'functional-difficulties',
    title: 'Everyday functional difficulties report',
    purpose: 'How symptoms affect daily tasks – what works, what does not, what help you need.',
  },
  {
    id: 'disability-assessment',
    title: 'Disability assessment preparation document',
    purpose: 'Structured notes for a benefit or work capability assessment, in your own words.',
  },
  {
    id: 'personal-statement',
    title: 'Personal statement',
    purpose: 'A first-person account of how the condition affects your daily life.',
  },
];

/** Questions asked for every report, plus report-specific prompts. */
export interface ReportAnswers {
  name?: string;
  conditions: string[]; // symptom/condition labels chosen
  sinceWhen: string;
  frequency: string;
  worseWhen: string;
  betterWhen: string;
  dailyImpact: string;
  supportReceived: string;
  otherNotes: string;
  /** Extra fields used by specific report types. */
  appointments: string;
  treatmentsTried: string;
  workImpact: string;
  helpNeeded: string;
}

export const EMPTY_ANSWERS: ReportAnswers = {
  conditions: [],
  sinceWhen: '',
  frequency: '',
  worseWhen: '',
  betterWhen: '',
  dailyImpact: '',
  supportReceived: '',
  otherNotes: '',
  appointments: '',
  treatmentsTried: '',
  workImpact: '',
  helpNeeded: '',
};

export interface SavedReport {
  id: string;
  type: ReportType;
  title: string;
  body: string;
  createdAt: string;
}

const DRAFT_KEY = 'reports.draft';
const SAVED_KEY = 'reports.saved';

export function loadDraft(): { type: ReportType; answers: ReportAnswers } {
  const d = loadJSON<{ type: ReportType; answers: ReportAnswers } | null>(DRAFT_KEY, null);
  if (d && d.type && d.answers) return { type: d.type, answers: { ...EMPTY_ANSWERS, ...d.answers } };
  return { type: 'gp-appointment', answers: { ...EMPTY_ANSWERS } };
}

export function saveDraft(type: ReportType, answers: ReportAnswers): boolean {
  return saveJSON(DRAFT_KEY, { type, answers });
}

export function clearDraft(): void {
  saveJSON(DRAFT_KEY, null);
}

export function loadSavedReports(): SavedReport[] {
  const saved = loadJSON<SavedReport[]>(SAVED_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveReport(report: SavedReport): boolean {
  const list = loadSavedReports().filter((r) => r.id !== report.id);
  list.unshift(report);
  return saveJSON(SAVED_KEY, list.slice(0, 50));
}

export function deleteSavedReport(id: string): boolean {
  return saveJSON(
    SAVED_KEY,
    loadSavedReports().filter((r) => r.id !== id)
  );
}

export function newReportId(): string {
  return `rep-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function listOrDash(value: string): string {
  return value.trim() ? value.trim() : '—';
}

/**
 * Build report text strictly from answers. Missing answers are rendered as
 * em dashes, never filled with assumptions.
 */
export function generateReport(type: ReportType, a: ReportAnswers): string {
  const conditions = a.conditions.length > 0 ? a.conditions.join('; ') : '—';
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const header = `Prepared by ${a.name?.trim() ? a.name.trim() : 'the person named above'} · ${today}`;

  const intro = `This document was written by me, from my own experience of my condition. It describes what I can and cannot do reliably. Nothing here is invented – where something does not apply, it says so.`;

  const core = [
    `Condition(s) / symptoms: ${conditions}`,
    `How long I have had them: ${listOrDash(a.sinceWhen)}`,
    `How often they occur: ${listOrDash(a.frequency)}`,
    `What makes them worse: ${listOrDash(a.worseWhen)}`,
    `What makes them easier to manage: ${listOrDash(a.betterWhen)}`,
    `How they affect my everyday life: ${listOrDash(a.dailyImpact)}`,
    `Support or treatment I have received: ${listOrDash(a.supportReceived)}`,
  ];

  switch (type) {
    case 'gp-appointment':
      return [
        `GP APPOINTMENT SUMMARY`,
        header,
        '',
        intro,
        '',
        'What I would like to discuss today:',
        ...core,
        '',
        `Appointments, tests or referrals I am waiting for: ${listOrDash(a.appointments)}`,
        `Treatments I have tried and how they went: ${listOrDash(a.treatmentsTried)}`,
        '',
        `Anything else I want to raise: ${listOrDash(a.otherNotes)}`,
        '',
        'Questions for the GP:',
        '1. What are the next steps for my symptoms?',
        '2. What should make me contact you sooner?',
        '3. What referrals or tests do you think I need?',
      ].join('\n');

    case 'medical-history':
      return [
        `MEDICAL HISTORY SUMMARY`,
        header,
        '',
        intro,
        '',
        `Condition(s): ${conditions}`,
        `Started: ${listOrDash(a.sinceWhen)}`,
        '',
        'Appointments, tests and referrals:',
        listOrDash(a.appointments),
        '',
        'Treatments tried and their effects:',
        listOrDash(a.treatmentsTried),
        '',
        `Ongoing support: ${listOrDash(a.supportReceived)}`,
        `Additional notes: ${listOrDash(a.otherNotes)}`,
      ].join('\n');

    case 'symptom-summary':
      return [
        `SYMPTOM AND COMPLICATION SUMMARY`,
        header,
        '',
        intro,
        '',
        ...core,
        '',
        `Treatments tried: ${listOrDash(a.treatmentsTried)}`,
        `Additional notes: ${listOrDash(a.otherNotes)}`,
      ].join('\n');

    case 'functional-difficulties':
      return [
        `EVERYDAY FUNCTIONAL DIFFICULTIES`,
        header,
        '',
        intro,
        '',
        `Symptoms/conditions: ${conditions}`,
        `Duration: ${listOrDash(a.sinceWhen)} · Frequency: ${listOrDash(a.frequency)}`,
        '',
        'Effect on everyday activities:',
        listOrDash(a.dailyImpact),
        '',
        `What makes things harder: ${listOrDash(a.worseWhen)}`,
        `What helps: ${listOrDash(a.betterWhen)}`,
        `Help or support I need: ${listOrDash(a.helpNeeded)}`,
        `Effect on work or study: ${listOrDash(a.workImpact)}`,
        '',
        `Further notes: ${listOrDash(a.otherNotes)}`,
      ].join('\n');

    case 'disability-assessment':
      return [
        `DISABILITY ASSESSMENT PREPARATION`,
        header,
        '',
        intro,
        '',
        `Condition(s)/symptoms: ${conditions}`,
        `Since: ${listOrDash(a.sinceWhen)} · Frequency: ${listOrDash(a.frequency)}`,
        '',
        'Daily life – what happens in practice:',
        listOrDash(a.dailyImpact),
        '',
        'Tasks and the difficulties I have (with the help I need):',
        listOrDash(a.helpNeeded),
        '',
        'Worse days / triggers:',
        listOrDash(a.worseWhen),
        '',
        'Things that help (and their limits):',
        listOrDash(a.betterWhen),
        '',
        `Treatment and support received: ${listOrDash(a.supportReceived)}`,
        `Work or study impact: ${listOrDash(a.workImpact)}`,
        `Notes: ${listOrDash(a.otherNotes)}`,
        '',
        'I have described my typical and difficult days honestly, without exaggeration or minimisation.',
      ].join('\n');

    case 'personal-statement':
      return [
        `PERSONAL STATEMENT`,
        header,
        '',
        `I am writing this in my own words about how ${conditions === '—' ? 'my condition' : conditions} affects my daily life.`,
        '',
        `I have had these problems for: ${listOrDash(a.sinceWhen)}. They occur: ${listOrDash(a.frequency)}.`,
        '',
        `In everyday life, this means: ${listOrDash(a.dailyImpact)}`,
        '',
        `Things that make it harder: ${listOrDash(a.worseWhen)}`,
        `Things that help, and their limits: ${listOrDash(a.betterWhen)}`,
        '',
        `The help or support I receive: ${listOrDash(a.supportReceived)}`,
        `Impact on work or study: ${listOrDash(a.workImpact)}`,
        '',
        `Anything else I want to say: ${listOrDash(a.otherNotes)}`,
      ].join('\n');

    default:
      return '';
  }
}
