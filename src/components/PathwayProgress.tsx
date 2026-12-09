'use client';

import { useEffect, useState } from 'react';
import { pathwayProgress } from '@/lib/progress';

/** Shows saved step progress for a pathway (client-only to avoid hydration mismatch). */
export function PathwayProgress({ pathwaySlug, totalSteps }: { pathwaySlug: string; totalSteps: number }) {
  const [state, setState] = useState<{ viewed: number; percent: number } | null>(null);

  useEffect(() => {
    const p = pathwayProgress(pathwaySlug, totalSteps);
    setState({ viewed: p.viewed, percent: p.percent });
  }, [pathwaySlug, totalSteps]);

  if (state === null) return null;
  if (state.viewed === 0) {
    return <p className="small muted">Nothing visited yet on this pathway – progress is saved on this device as you go.</p>;
  }
  return (
    <div style={{ margin: '1rem 0' }}>
      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalSteps}
        aria-valuenow={state.viewed}
        aria-label="Pathway progress"
      >
        <div className="progress__bar" style={{ width: `${state.percent}%` }} />
      </div>
      <span className="progress-label">
        {state.viewed} of {totalSteps} steps visited ({state.percent}%)
      </span>
    </div>
  );
}
