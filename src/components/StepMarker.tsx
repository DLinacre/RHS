'use client';

import { useEffect } from 'react';
import { markStepViewed } from '@/lib/progress';

/** Records that this pathway step has been viewed (local storage only). */
export function StepMarker({ pathwaySlug, stepSlug }: { pathwaySlug: string; stepSlug: string }) {
  useEffect(() => {
    markStepViewed(pathwaySlug, stepSlug);
  }, [pathwaySlug, stepSlug]);
  return null;
}
