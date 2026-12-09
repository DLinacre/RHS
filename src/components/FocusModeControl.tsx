'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'rhs-focus-mode';

/**
 * "Focus view" – a low-stimulation reading mode for people who are
 * cognitively fatigued (very common with RHS). It hides decorative
 * figures and related links, calms the layout and makes prose slightly
 * larger. It does NOT remove clinical signposting (sources, urgent-care
 * banners, questions to ask your doctor) – safety content stays visible.
 * Preference is stored locally on the device; nothing leaves the browser.
 */
export function FocusModeControl({ onChange }: { onChange: (on: boolean) => void }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) === '1';
      setOn(saved);
      onChange(saved);
    } catch {
      // private mode / storage blocked – default to off
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    setOn((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        // storage unavailable – still toggle for this session
      }
      onChange(next);
      return next;
    });
  };

  return (
    <button
      type="button"
      className="focus-toggle no-print"
      aria-pressed={on}
      title={
        on
          ? 'Focus view is on – figures and related links are hidden; prose is larger. Safety signposting stays visible.'
          : 'Focus view: hide figures and related links and enlarge prose – helpful when you are very tired.'
      }
      onClick={toggle}
    >
      {on ? '✓ Focus view on' : 'Focus view'}
    </button>
  );
}
