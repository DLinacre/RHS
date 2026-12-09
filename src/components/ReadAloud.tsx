'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type SpeechState = 'idle' | 'playing' | 'paused';

interface Props {
  /** Plain text to read (never auto-started). */
  text: string;
  id?: string;
}

/**
 * Read-aloud controls using the browser Speech Synthesis API.
 * Never starts automatically; exposes visible play, pause and stop, and
 * explains clearly when the browser does not support speech synthesis.
 */
export function ReadAloud({ text, id = 'readaloud' }: Props) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [state, setState] = useState<SpeechState>('idle');
  const [error, setError] = useState<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const textRef = useRef(text);
  textRef.current = text;

  useEffect(() => {
    const ok = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    setSupported(Boolean(ok));
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setState('idle');
    setError(null);
  }, []);

  const play = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = textRef.current.replace(/\s+/g, ' ').trim();
      if (!clean) {
        setError('There is no text to read on this page yet.');
        return;
      }
      const utter = new SpeechSynthesisUtterance(clean.slice(0, 12000));
      utter.rate = 0.95;
      utter.onend = () => setState('idle');
      utter.onerror = (ev) => {
        setState('idle');
        const err = (ev as SpeechSynthesisErrorEvent).error;
        if (err !== 'canceled' && err !== 'interrupted') {
          setError('Speech stopped unexpectedly. Your browser may not support reading this text.');
        }
      };
      utteranceRef.current = utter;
      window.speechSynthesis.speak(utter);
      setState('playing');
      setError(null);
    } catch {
      setState('idle');
      setError('Read-aloud could not start in this browser.');
    }
  }, []);

  const pause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setState('playing');
    } else {
      window.speechSynthesis.pause();
      setState('paused');
    }
  }, []);

  if (supported === null) return null;

  if (!supported) {
    return (
      <p className="small muted no-print" id={`${id}-unsupported`}>
        Read-aloud is not available in this browser. You can use your browser’s own reading
        features, or simply reduce the amount of text with the reading level options above.
      </p>
    );
  }

  return (
    <div className="readaloud no-print" role="group" aria-label="Read this page aloud">
      <button
        type="button"
        className="btn btn--secondary btn--small"
        onClick={() => (state === 'playing' ? pause() : play())}
        aria-describedby={`${id}-status`}
      >
        {state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : '▶ Play'}
      </button>
      <button
        type="button"
        className="btn btn--secondary btn--small"
        onClick={stop}
        disabled={state === 'idle'}
        aria-describedby={`${id}-status`}
      >
        ■ Stop
      </button>
      <span className="readaloud__status" id={`${id}-status`} aria-live="polite">
        {state === 'playing'
          ? 'Reading… (speech starts only when you press Play)'
          : state === 'paused'
            ? 'Paused'
            : error
              ? error
              : 'Not reading. Press Play to hear this page.'}
      </span>
    </div>
  );
}
