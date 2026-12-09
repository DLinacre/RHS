'use client';

import { Fragment, type ReactNode } from 'react';
import { resolveRef, GLOSSARY_MAP } from '@/content';

const TOKEN_RE =
  /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]|\[([^\]]+?)\]\((https?:\/\/[^)\s]+)\)|\*\*([^*]+?)\*\*/g;

/**
 * Renders inline content markup:
 *  [[term]] / [[slug|label]]  → glossary or cross-page link
 *  [label](https://url)      → external link
 *  **text**                   → strong
 */
export function InlineText({ text }: { text: string }): ReactNode {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const [, refRaw, refLabel, linkLabel, linkHref, strong] = match;
    if (refRaw !== undefined) {
      const slug = refRaw.trim().toLowerCase().replace(/\s+/g, '-');
      const label = (refLabel ?? refRaw).trim();
      const glossaryTerm = GLOSSARY_MAP[slug];
      if (glossaryTerm) {
        nodes.push(
          <a
            key={i++}
            href={`/glossary#${glossaryTerm.slug}`}
            className="glossary-term"
            title={glossaryTerm.definition}
          >
            {label}
          </a>
        );
      } else {
        const resolved = resolveRef(slug);
        if (resolved) {
          nodes.push(
            <a key={i++} href={resolved.url}>
              {label}
            </a>
          );
        } else {
          // Never render a broken link: fall back to plain text.
          nodes.push(<Fragment key={i++}>{label}</Fragment>);
        }
      }
    } else if (linkLabel !== undefined && linkHref !== undefined) {
      nodes.push(
        <a key={i++} href={linkHref} target="_blank" rel="noopener noreferrer">
          {linkLabel}
        </a>
      );
    } else if (strong !== undefined) {
      nodes.push(
        <strong key={i++}>{strong}</strong>
      );
    }
    last = match.index + match[0].length;
    i++;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
