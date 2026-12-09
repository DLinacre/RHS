/**
 * Local-storage helpers. All personal data stays in the visitor's browser.
 * Every function is SSR-safe (returns defaults during static rendering).
 */

const PREFIX = 'rhs.';

export function storageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const probe = `${PREFIX}__probe__`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

export interface StoredEntry {
  key: string;
  bytes: number;
}

/** List every key this app stores, with sizes, for the privacy page. */
export function listStoredEntries(): StoredEntry[] {
  if (typeof window === 'undefined') return [];
  const out: StoredEntry[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PREFIX)) {
        out.push({ key: key.slice(PREFIX.length), bytes: (window.localStorage.getItem(key) ?? '').length });
      }
    }
  } catch {
    /* ignore */
  }
  return out;
}

/** Delete every piece of data this app has stored. Returns count removed. */
export function clearAllAppData(): number {
  if (typeof window === 'undefined') return 0;
  let removed = 0;
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PREFIX)) keys.push(key);
    }
    for (const key of keys) {
      window.localStorage.removeItem(key);
      removed++;
    }
  } catch {
    /* ignore */
  }
  return removed;
}

/** Collect all app data as a downloadable JSON object. */
export function exportAllAppData(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (typeof window === 'undefined') return out;
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PREFIX)) {
        const raw = window.localStorage.getItem(key);
        try {
          out[key.slice(PREFIX.length)] = raw ? JSON.parse(raw) : null;
        } catch {
          out[key.slice(PREFIX.length)] = raw;
        }
      }
    }
  } catch {
    /* ignore */
  }
  return out;
}

export function downloadFile(filename: string, content: string, mime: string): void {
  if (typeof document === 'undefined') return;
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
