'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';
export type TextScale = '1' | '1.15' | '1.3';

interface Settings {
  theme: ThemeChoice;
  textScale: TextScale;
  simplified: boolean;
  ready: boolean;
}

interface SettingsContextValue extends Settings {
  setTheme: (t: ThemeChoice) => void;
  setTextScale: (s: TextScale) => void;
  setSimplified: (v: boolean) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

const KEY = 'settings';

function readStored(): { theme: ThemeChoice; textScale: TextScale; simplified: boolean } {
  if (typeof window === 'undefined') {
    return { theme: 'system', textScale: '1', simplified: false };
  }
  try {
    const raw = window.localStorage.getItem(`rhs.${KEY}`);
    if (raw) {
      const v = JSON.parse(raw);
      return {
        theme: v.theme === 'light' || v.theme === 'dark' ? v.theme : 'system',
        textScale: v.textScale === '1.15' || v.textScale === '1.3' ? v.textScale : '1',
        simplified: Boolean(v.simplified),
      };
    }
  } catch {
    /* ignore */
  }
  return { theme: 'system', textScale: '1', simplified: false };
}

function apply(settings: { theme: ThemeChoice; textScale: TextScale; simplified: boolean }): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  let theme = settings.theme;
  if (theme === 'system') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', theme);
  root.setAttribute('data-text-scale', settings.textScale);
  root.setAttribute('data-simplified', settings.simplified ? 'on' : 'off');
}

export function Providers({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>({
    theme: 'system',
    textScale: '1',
    simplified: false,
    ready: false,
  });

  // Load stored preferences after mount (static render must not depend on them).
  useEffect(() => {
    const stored = readStored();
    apply(stored);
    setSettings({ ...stored, ready: true });

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (readStored().theme === 'system') apply(readStored());
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const persist = useCallback((next: { theme: ThemeChoice; textScale: TextScale; simplified: boolean }) => {
    apply(next);
    try {
      window.localStorage.setItem(`rhs.${KEY}`, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setSettings({ ...next, ready: true });
  }, []);

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...settings,
      setTheme: (theme) => persist({ ...readStored(), theme }),
      setTextScale: (textScale) => persist({ ...readStored(), textScale }),
      setSimplified: (simplified) => persist({ ...readStored(), simplified }),
    }),
    [settings, persist]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within Providers');
  return ctx;
}
