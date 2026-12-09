'use client';

import { useMemo, useState } from 'react';
import type { Block, ReadingLevel, Topic } from '@/content';
import { getSources } from '@/content';
import { ContentRenderer, blocksToText } from './ContentRenderer';
import { ReadingLevelControl } from './ReadingLevelControl';
import { ReadAloud } from './ReadAloud';
import { RelatedLinks } from './RelatedLinks';
import { Illustration } from './illustrations/Illustration';
import { FocusModeControl } from './FocusModeControl';

function blocksForLevel(topic: Topic, level: ReadingLevel): Block[] {
  if (level === 'quick') return topic.quick;
  if (level === 'plain') return [...topic.quick, ...topic.plain];
  return [...topic.quick, ...topic.plain, ...topic.detail];
}

interface Props {
  topic: Topic;
  /** Persist the chosen level for the session. */
  initialLevel?: ReadingLevel;
}

/**
 * The standard article view: reading level control, read-aloud, content,
 * sources, review date and related links.
 */
export function TopicView({ topic, initialLevel = 'plain' }: Props) {
  const [level, setLevel] = useState<ReadingLevel>(initialLevel);
  const [focusMode, setFocusMode] = useState(false);
  const blocks = useMemo(() => blocksForLevel(topic, level), [topic, level]);
  const text = useMemo(() => blocksToText(blocks), [blocks]);
  const sources = useMemo(() => getSources(topic.sources), [topic.sources]);

  return (
    <div className={focusMode ? 'reader reader-focus no-print-parent' : 'reader'}>
      <div className="reader__toolbar no-print">
        <ReadingLevelControl level={level} onChange={setLevel} />
        <FocusModeControl onChange={setFocusMode} />
      </div>
      <ReadAloud text={text} id={`ra-${topic.slug}`} />
      {level === 'quick' && topic.plain.length > 0 && (
        <p className="banner banner--info small">
          This is the quick version. Choose <strong>Plain English</strong> above for the full
          explanation, or <strong>More detail</strong> for the science.
        </p>
      )}
      {!focusMode && topic.figure ? <Illustration id={topic.figure} /> : null}
      <ContentRenderer blocks={blocks} />

      <section aria-labelledby={`sources-${topic.slug}`} style={{ marginTop: '2rem' }}>
        <h2 id={`sources-${topic.slug}`} style={{ fontSize: '1.1rem' }}>
          Sources and review
        </h2>
        {sources.length > 0 ? (
          <ul className="source-list small">
            {sources.map((s) => (
              <li key={s.id}>
                <span className="source-org">{s.org}</span>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
                {s.note ? <div className="muted">{s.note}</div> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="small muted">Practical guidance – no external sources required.</p>
        )}
        <p className="reviewed">
          Information reviewed on{' '}
          <time dateTime={topic.reviewed}>
            {new Date(`${topic.reviewed}T00:00:00Z`).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>{' '}
          against the sources listed above.
        </p>
      </section>

      {!focusMode && <RelatedLinks slugs={topic.related ?? []} />}
    </div>
  );
}
