import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import axe from 'axe-core';
import { EarExplorer } from '@/components/EarExplorer';
import { NerveExplorer } from '@/components/NerveExplorer';
import { DayInLife } from '@/components/DayInLife';
import { RecoveryTimeline } from '@/components/RecoveryTimeline';
import { ILLUSTRATIONS } from '@/components/illustrations/static-figures';
import { Illustration } from '@/components/illustrations/Illustration';
import { ANATOMY_STRUCTURES, ANATOMY_MAP } from '@/content/anatomy';
import { SEARCH_INDEX, resolveRef } from '@/content';

describe('illustration registry', () => {
  it('has every registered illustration renderable with an accessible name', () => {
    for (const [id, Art] of Object.entries(ILLUSTRATIONS)) {
      const { container, unmount } = render(<Art />);
      const svg = container.querySelector('svg');
      expect(svg, `figure ${id} should render an svg`).toBeTruthy();
      expect(
        svg?.getAttribute('role') === 'img' || svg?.getAttribute('role') === 'group',
        `figure ${id} should expose an accessible role`
      ).toBe(true);
      unmount();
    }
  });

  it('Illustration wrapper renders title, badge and caption', () => {
    render(<Illustration id="tinnitus" />);
    expect(screen.getByText('Tinnitus – a visual metaphor')).toBeInTheDocument();
    expect(screen.getByText(/Visual metaphor only/i)).toBeInTheDocument();
    expect(screen.getByText('Simplified illustration')).toBeInTheDocument();
  });

  it('image-backed figures render a local <img> with meaningful alt and a licence credit', () => {
    for (const id of ['ear-anatomy', 'nerve-path', 'hearing-pathway', 'balance-system', 'facial-movement', 'nerve-damage', 'ramsay-hunt-signs', 'hyperacusis-ldl'] as const) {
      const { container, unmount } = render(<Illustration id={id} />);
      const img = container.querySelector('img');
      expect(img, `figure ${id} should render an img`).toBeTruthy();
      expect(img?.getAttribute('src')).toMatch(/^\/images\/medical\//);
      expect((img?.getAttribute('alt') ?? '').length).toBeGreaterThan(40);
      expect(container.textContent).toMatch(/Image:/);
      expect(container.textContent).toMatch(/CC BY|Free-use licence|public domain|ShareAlike/i);
      unmount();
    }
  });
});

describe('anatomy content', () => {
  it('every structure maps to itself and has complete teaching fields', () => {
    expect(ANATOMY_STRUCTURES.length).toBeGreaterThanOrEqual(15);
    for (const s of ANATOMY_STRUCTURES) {
      expect(ANATOMY_MAP[s.id], `missing ANATomy map entry for ${s.id}`).toBeTruthy();
      expect(s.simple.length).toBeGreaterThan(20);
      expect(s.advanced.length).toBeGreaterThan(20);
      expect(Array.isArray(s.symptoms)).toBe(true);
      expect(['outer', 'middle', 'inner', 'nerve']).toContain(s.group);
    }
  });

  it('facial nerve is flagged as commonly affected and carries the urgent sign', () => {
    const facial = ANATOMY_MAP['facial-nerve'];
    expect(facial.rhs).toBe(true);
    expect(facial.symptoms.join(' ').toLowerCase()).toMatch(/weak|paralysis|droop/);
  });
});

describe('interactive anatomy explorers', () => {
  it('ear explorer updates the detail panel when a structure is chosen', () => {
    render(<EarExplorer />);
    expect(screen.getByRole('heading', { name: /facial nerve/i })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Cochlea/i })[0]);
    expect(screen.getByRole('heading', { name: /Cochlea/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ramsay Hunt involvement/i })).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(screen.getByRole('button', { name: /Ramsay Hunt involvement/i }));
    expect(screen.getByRole('button', { name: /Ramsay Hunt involvement/i })).toHaveAttribute('aria-pressed', 'true');
  });

  it('nerve explorer switches between nerves and depth modes', () => {
    render(<NerveExplorer />);
    expect(screen.getByRole('heading', { name: /Facial nerve/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Vestibulocochlear nerve (cranial nerve VIII)' }));
    expect(screen.getByRole('heading', { name: /Vestibulocochlear nerve/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /More detail/i }));
    expect(screen.getByText(/cochlear nerve carries/i)).toBeInTheDocument();
  });

  it('ear explorer has no accessibility violations', async () => {
    const { container } = render(<EarExplorer />);
    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations).toEqual([]);
  });

  it('nerve explorer has no accessibility violations', async () => {
    const { container } = render(<NerveExplorer />);
    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});

describe('day in the life and recovery timeline', () => {
  it('covers at least ten situations and switches panels via tabs', () => {
    render(<DayInLife />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBeGreaterThanOrEqual(10);
    const target = screen.getByRole('tab', { name: /Working with unpredictable fatigue/i });
    fireEvent.click(target);
    expect(target).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: /Working with unpredictable fatigue/i })).toBeInTheDocument();
  });

  it('timeline exposes all stages and switches content', () => {
    render(<RecoveryTimeline />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBeGreaterThanOrEqual(8);
    const target = screen.getByRole('tab', { name: /Persistent symptoms/i });
    fireEvent.click(target);
    expect(target).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel').textContent).toContain('not because you failed');
  });
});

describe('v2 routes are reachable from content', () => {
  it('search index includes the new v2 pages', () => {
    const urls = SEARCH_INDEX.map((d) => d.url);
    expect(urls).toContain('/anatomy');
    expect(urls).toContain('/anatomy/nerves');
    expect(urls).toContain('/day-in-life');
    expect(urls).toContain('/recovery');
  });

  it('static references to new pages resolve to real URLs', () => {
    expect(resolveRef('anatomy')?.url).toBe('/anatomy');
    expect(resolveRef('nerve-anatomy')?.url).toBe('/anatomy/nerves');
    expect(resolveRef('day-in-life')?.url).toBe('/day-in-life');
    expect(resolveRef('recovery')?.url).toBe('/recovery');
  });
});
