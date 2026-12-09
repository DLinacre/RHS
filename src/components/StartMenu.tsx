'use client';

import Link from 'next/link';
import { PATHWAYS } from '@/content';
import { Icon } from './Icon';

/**
 * The interactive starting question: twelve large selectable options.
 * Implemented as links so they work without JavaScript too.
 */
export function StartMenu() {
  return (
    <div className="grid" role="list" aria-label="Choose what you would like help understanding">
      {PATHWAYS.map((p) => (
        <Link key={p.slug} href={`/pathways/${p.slug}`} className="option-card" role="listitem">
          <span className="option-card__icon">
            <Icon name={p.icon} />
          </span>
          <span className="option-card__body">
            <span className="option-card__title">{p.title}</span>
            <span className="option-card__blurb">{p.blurb}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
