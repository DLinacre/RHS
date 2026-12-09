/**
 * Locally saved learning progress, notes, questions and reminders.
 * Used by pathways, the dashboard and the privacy page.
 */
import { loadJSON, saveJSON } from './storage';

const PROGRESS_KEY = 'progress.pathways';
const REMINDERS_KEY = 'dashboard.reminders';
const QUESTIONS_KEY = 'dashboard.questions';
const NOTES_KEY = 'dashboard.notes';

export interface PathwayProgress {
  /** Step slugs the visitor has opened. */
  stepsViewed: string[];
  /** Quiz question ids answered correctly (any attempt counted as viewed). */
  quizAnswered: string[];
  lastVisited?: string;
}

export function loadProgress(): Record<string, PathwayProgress> {
  const p = loadJSON<Record<string, PathwayProgress>>(PROGRESS_KEY, {});
  return p && typeof p === 'object' ? p : {};
}

export function markStepViewed(pathwaySlug: string, stepSlug: string): void {
  const all = loadProgress();
  const entry = all[pathwaySlug] ?? { stepsViewed: [], quizAnswered: [] };
  if (!entry.stepsViewed.includes(stepSlug)) entry.stepsViewed.push(stepSlug);
  entry.lastVisited = new Date().toISOString();
  all[pathwaySlug] = entry;
  saveJSON(PROGRESS_KEY, all);
}

export function markQuizAnswered(pathwaySlug: string, questionId: string): void {
  const all = loadProgress();
  const entry = all[pathwaySlug] ?? { stepsViewed: [], quizAnswered: [] };
  if (!entry.quizAnswered.includes(questionId)) entry.quizAnswered.push(questionId);
  entry.lastVisited = new Date().toISOString();
  all[pathwaySlug] = entry;
  saveJSON(PROGRESS_KEY, all);
}

export function pathwayProgress(pathwaySlug: string, totalSteps: number): {
  viewed: number;
  total: number;
  percent: number;
  entry: PathwayProgress;
} {
  const entry = loadProgress()[pathwaySlug] ?? { stepsViewed: [], quizAnswered: [] };
  const viewed = entry.stepsViewed.length;
  return {
    viewed,
    total: totalSteps,
    percent: totalSteps > 0 ? Math.round((viewed / totalSteps) * 100) : 0,
    entry,
  };
}

export interface ReminderItem {
  id: string;
  date: string;
  text: string;
  done?: boolean;
}

export interface QuestionItem {
  id: string;
  text: string;
  createdAt: string;
  done?: boolean;
}

export interface NoteItem {
  id: string;
  text: string;
  createdAt: string;
}

function loadList<T extends { id: string }>(key: string): T[] {
  const list = loadJSON<T[]>(key, []);
  return Array.isArray(list) ? list : [];
}

export function loadReminders(): ReminderItem[] {
  return loadList<ReminderItem>(REMINDERS_KEY).sort((a, b) => a.date.localeCompare(b.date));
}
export function saveReminders(list: ReminderItem[]): boolean {
  return saveJSON(REMINDERS_KEY, list);
}
export function loadQuestions(): QuestionItem[] {
  return loadList<QuestionItem>(QUESTIONS_KEY);
}
export function saveQuestions(list: QuestionItem[]): boolean {
  return saveJSON(QUESTIONS_KEY, list);
}
export function loadNotes(): NoteItem[] {
  return loadList<NoteItem>(NOTES_KEY);
}
export function saveNotes(list: NoteItem[]): boolean {
  return saveJSON(NOTES_KEY, list);
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
