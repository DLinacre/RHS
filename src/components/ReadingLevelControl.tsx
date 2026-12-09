'use client';

import type { ReadingLevel } from '@/content';

const LEVELS: { id: ReadingLevel; label: string; hint: string }[] = [
  { id: 'quick', label: 'Quick explanation', hint: 'The essentials in a few sentences' },
  { id: 'plain', label: 'Plain English', hint: 'A straightforward, full explanation' },
  { id: 'detail', label: 'More detail', hint: 'Deeper medical detail for the curious' },
];

interface Props {
  level: ReadingLevel;
  onChange: (level: ReadingLevel) => void;
}

/** Segmented control choosing the reading depth for a topic. */
export function ReadingLevelControl({ level, onChange }: Props) {
  return (
    <div className="reading-controls no-print">
      <div>
        <span className="reading-controls__label" id="reading-level-label">
          Reading level:
        </span>{' '}
        <div className="segmented" role="group" aria-labelledby="reading-level-label">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={level === l.id}
              title={l.hint}
              onClick={() => onChange(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      <span className="small muted">{LEVELS.find((l) => l.id === level)?.hint}</span>
    </div>
  );
}
