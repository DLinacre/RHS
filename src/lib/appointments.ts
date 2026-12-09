/**
 * Appointment preparation assistant: selections → printable summary.
 * Stored locally on the visitor's device.
 */
import { loadJSON, saveJSON } from './storage';

export interface AppointmentSelection {
  symptoms: string[];
  questions: string[];
  records: string[];
  treatments: string[];
  difficulties: string[];
  when?: string;
  who?: string;
}

export const EMPTY_SELECTION: AppointmentSelection = {
  symptoms: [],
  questions: [],
  records: [],
  treatments: [],
  difficulties: [],
};

export const SYMPTOM_OPTIONS: string[] = [
  'Facial weakness or paralysis',
  'Eye not closing fully / dry eye',
  'Hearing loss or muffled hearing',
  'Tinnitus (ringing, buzzing)',
  'Sound sensitivity (hyperacusis)',
  'Dizziness or vertigo',
  'Balance problems / unsteadiness',
  'Taste changes',
  'Ear or facial pain',
  'Headaches or migraines',
  'Fatigue / low stamina',
  'Concentration or memory difficulties',
  'Sleep problems',
  'Anxiety or low mood',
  'Social or communication difficulties',
];

export const QUESTION_OPTIONS: string[] = [
  'What is my diagnosis exactly, and is it in my notes?',
  'Do I need a hearing test now – and when should it be repeated?',
  'Is my eye at risk, and what protection should I use?',
  'What treatment do you recommend, and should it start today?',
  'What improvement is realistic, and by when?',
  'What red flags mean I should contact you sooner?',
  'Should I be referred to ENT, audiology or a facial palsy service?',
  'When can I return to work / driving / exercise?',
  'Could any of my medicines be making symptoms worse?',
  'What are the next options if symptoms do not improve?',
  'Can you write a fit note / referral letter for me?',
  'Can I have copies of my letters and test results?',
];

export const RECORD_OPTIONS: string[] = [
  'Symptom tracker printout or export',
  'Generated appointment summary / report',
  'List of medicines and doses',
  'Letters from hospital or specialists',
  'Hearing test results',
  'Previous GP letters / fit notes',
  'Questions list (from this tool)',
  'Photographs showing change over time (if relevant)',
  'Details of appointments I have attended',
];

export const TREATMENT_OPTIONS: string[] = [
  'Antiviral tablets (e.g. aciclovir, valaciclovir)',
  'Steroid tablets (e.g. prednisolone)',
  'Eye drops / ointment',
  'Painkillers or nerve-pain medicines',
  'Hearing aids or CROS device',
  'Physiotherapy / facial exercises',
  'Vestibular (balance) exercises',
  'Talking therapy / counselling',
  'Nothing yet – I have not been offered treatment',
];

export const DIFFICULTY_OPTIONS: string[] = [
  'I cannot explain how tired I feel',
  'I cannot describe the dizziness accurately',
  'People think I am fine because I look fine',
  'I forget what I meant to say once I am in the room',
  'I cannot follow speech in the appointment room',
  'I get overwhelmed and leave having asked nothing',
  'I do not know which symptoms are related to the condition',
  'I am worried about money, work or benefits',
];

const KEY = 'appointments.current';
const SAVED_KEY = 'appointments.saved';

export interface SavedAppointment {
  id: string;
  selection: AppointmentSelection;
  createdAt: string;
}

export function loadSelection(): AppointmentSelection {
  const s = loadJSON<AppointmentSelection | null>(KEY, null);
  return s ? { ...EMPTY_SELECTION, ...s } : { ...EMPTY_SELECTION };
}

export function saveSelection(selection: AppointmentSelection): boolean {
  return saveJSON(KEY, selection);
}

export function loadSavedAppointments(): SavedAppointment[] {
  const list = loadJSON<SavedAppointment[]>(SAVED_KEY, []);
  return Array.isArray(list) ? list : [];
}

export function saveAppointment(selection: AppointmentSelection): boolean {
  const item: SavedAppointment = {
    id: `appt-${Date.now().toString(36)}`,
    selection,
    createdAt: new Date().toISOString(),
  };
  return saveJSON(SAVED_KEY, [item, ...loadSavedAppointments()].slice(0, 20));
}

export function deleteAppointment(id: string): boolean {
  return saveJSON(
    SAVED_KEY,
    loadSavedAppointments().filter((a) => a.id !== id)
  );
}

function toggle(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export function toggleIn(listName: keyof AppointmentSelection, item: string): AppointmentSelection {
  const current = loadSelection();
  const value = current[listName];
  if (!Array.isArray(value)) return current;
  return { ...current, [listName]: toggle(value, item) };
}

/** Build the printable appointment summary from the current selections. */
export function buildSummary(selection: AppointmentSelection): string {
  const lines: string[] = [];
  const when = selection.when?.trim();
  const who = selection.who?.trim();
  lines.push('APPOINTMENT PREPARATION SUMMARY');
  lines.push(`Prepared: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`);
  if (when) lines.push(`Appointment: ${when}`);
  if (who) lines.push(`With: ${who}`);
  lines.push('');

  const section = (heading: string, items: string[]) => {
    lines.push(heading);
    if (items.length === 0) {
      lines.push('  – not selected –');
    } else {
      for (const item of items) lines.push(`  • ${item}`);
    }
    lines.push('');
  };

  section('Symptoms I want to discuss:', selection.symptoms);
  section('Questions I want to ask:', selection.questions);
  section('Records to bring:', selection.records);
  section('Treatments I have tried:', selection.treatments);
  section('Things I struggle to explain (I may need help saying these):', selection.difficulties);
  lines.push('I prepared this in advance so I can use the appointment time well.');
  return lines.join('\n');
}
