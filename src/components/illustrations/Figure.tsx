import type { ReactNode } from 'react';
import type { ImageCredit } from '@/content/image-credits';

/**
 * Consistent wrapper for every illustration on the site.
 * Every figure carries: a meaningful title, an accessible label, a short
 * caption/explanation and a badge stating whether it is a simplified
 * illustration or a detailed anatomical representation. Third-party images
 * additionally carry a visible licence credit.
 */
export function Figure({
  id,
  title,
  caption,
  kind = 'simplified',
  credit,
  children,
}: {
  /** Optional anchor id, e.g. for linking "see figure" from text. */
  id?: string;
  title: string;
  /** One or two sentences explaining what the figure shows. */
  caption: string;
  /** simplified = educational schematic; detailed = anatomically detailed. */
  kind?: 'simplified' | 'detailed';
  /** Attribution for third-party imagery shown under the caption. */
  credit?: ImageCredit;
  children: ReactNode;
}) {
  return (
    <figure className="figure" id={id}>
      <figcaption className="figure__title">
        <span>{title}</span>
        <span className={`figure__badge figure__badge--${kind}`}>
          {kind === 'detailed' ? 'Detailed anatomy' : 'Simplified illustration'}
        </span>
      </figcaption>
      <div className="figure__art">{children}</div>
      <p className="figure__caption">{caption}</p>
      {credit ? (
        <p className="figure__credit small">
          Image:{' '}
          <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
            {credit.sourceLabel}
          </a>{' '}
          by {credit.author} ·{' '}
          <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
            {credit.licenseName}
          </a>
        </p>
      ) : null}
    </figure>
  );
}
