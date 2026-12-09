import type { ReactNode } from 'react';
import type { Block } from '@/content';
import { InlineText } from './InlineText';

/** Plain-text extraction used by read-aloud and by tests. */
export function blocksToText(blocks: Block[]): string {
  const parts: string[] = [];
  for (const b of blocks) {
    switch (b.t) {
      case 'p':
      case 'h3':
        parts.push(b.text);
        break;
      case 'ul':
      case 'ask':
        parts.push(b.items.map((it) => `- ${it}`).join('\n'));
        break;
      case 'ol':
        parts.push(b.items.map((it, idx) => `${idx + 1}. ${it}`).join('\n'));
        break;
      case 'why':
        parts.push(`Why does this happen? ${b.text}`);
        break;
      case 'everyday':
        parts.push(`What does this mean for everyday life? ${b.text}`);
        break;
      case 'note':
      case 'urgent':
      case 'quote':
        parts.push(b.text);
        break;
    }
  }
  return parts.join('\n\n');
}

function Callout({
  label,
  variant,
  children,
}: {
  label: string;
  variant: 'why' | 'everyday' | 'ask' | 'note' | 'urgent';
  children: ReactNode;
}) {
  return (
    <div className={`callout callout--${variant}`}>
      <span className="callout__label">{label}</span>
      {children}
    </div>
  );
}

export function ContentRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="article">
      {blocks.map((block, idx) => {
        switch (block.t) {
          case 'p':
            return (
              <p key={idx}>
                <InlineText text={block.text} />
              </p>
            );
          case 'h3':
            return <h3 key={idx}>{block.text}</h3>;
          case 'ul':
            return (
              <ul key={idx}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={idx}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ol>
            );
          case 'why':
            return (
              <Callout key={idx} label="Why does this happen?" variant="why">
                <p>
                  <InlineText text={block.text} />
                </p>
              </Callout>
            );
          case 'everyday':
            return (
              <Callout key={idx} label="What does this mean for everyday life?" variant="everyday">
                <p>
                  <InlineText text={block.text} />
                </p>
              </Callout>
            );
          case 'ask':
            return (
              <Callout key={idx} label="What should I ask my doctor?" variant="ask">
                <ul className="mb-0">
                  {block.items.map((item, j) => (
                    <li key={j}>
                      <InlineText text={item} />
                    </li>
                  ))}
                </ul>
              </Callout>
            );
          case 'note':
            return (
              <Callout key={idx} label="Good to know" variant="note">
                <p>
                  <InlineText text={block.text} />
                </p>
              </Callout>
            );
          case 'urgent':
            return (
              <Callout key={idx} label="Urgent" variant="urgent">
                <p className="mb-0">
                  <InlineText text={block.text} />
                </p>
              </Callout>
            );
          case 'quote':
            return (
              <blockquote key={idx} className="quote">
                <InlineText text={block.text} />
              </blockquote>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
