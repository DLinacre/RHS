import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// React Testing Library auto-cleanup (vitest globals are disabled).
afterEach(() => {
  cleanup();
});

// jsdom does not implement speech synthesis; provide a controllable stub so
// read-aloud behaviour can be tested. Individual tests can spy on the methods.
class SpeechSynthesisUtteranceStub {
  text = '';
  lang = '';
  rate = 1;
  pitch = 1;
  volume = 1;
  onstart: ((ev: unknown) => void) | null = null;
  onend: ((ev: unknown) => void) | null = null;
  onerror: ((ev: unknown) => void) | null = null;
  constructor(text = '') {
    this.text = text;
  }
}

if (!('speechSynthesis' in window)) {
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    writable: true,
    value: {
      speaking: false,
      pending: false,
      paused: false,
      speak: () => {},
      cancel: () => {},
      pause: () => {},
      resume: () => {},
      getVoices: () => [],
      addEventListener: () => {},
      removeEventListener: () => {},
    },
  });
}
if (!('SpeechSynthesisUtterance' in window)) {
  Object.defineProperty(window, 'SpeechSynthesisUtterance', {
    configurable: true,
    writable: true,
    value: SpeechSynthesisUtteranceStub,
  });
}

// jsdom does not implement window.scrollTo used by smooth-scroll handlers.
if (!window.scrollTo) {
  window.scrollTo = (() => {}) as typeof window.scrollTo;
}

// jsdom lacks matchMedia; provide a minimal implementation honouring
// prefers-reduced-motion so motion-preference logic can be exercised.
if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}
