import { describe, expect, it, beforeEach } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ALL_IMAGE_CREDITS } from '../src/content/image-credits';
import { IMAGE_CREDITS } from '../src/content/image-credits';
import { TopicView } from '../src/components/TopicView';
import { SYMPTOM_MAP } from '../src/content';

beforeEach(() => {
  window.localStorage.clear();
});

describe('image credits registry', () => {
  it('every registered image exists on disk under /public', () => {
    for (const credit of ALL_IMAGE_CREDITS) {
      const file = path.join(process.cwd(), 'public', credit.src.replace(/^\//, ''));
      expect(existsSync(file), `missing ${credit.src}`).toBe(true);
      expect(credit.author.length).toBeGreaterThan(3);
      expect(credit.sourceUrl.startsWith('https://')).toBe(true);
      expect(credit.licenseUrl.startsWith('https://')).toBe(true);
      expect(credit.width).toBeGreaterThan(100);
      expect(credit.height).toBeGreaterThan(100);
    }
  });

  it('no credit hotlinks – all imagery is local', () => {
    for (const credit of ALL_IMAGE_CREDITS) {
      expect(credit.src.startsWith('/')).toBe(true);
    }
  });

  it('every credit has a machine-checkable licence name', () => {
    for (const credit of Object.values(IMAGE_CREDITS)) {
      expect(credit.licenseName).toMatch(/CC BY|public domain|Free-use/i);
    }
  });
});

describe('Focus view (fatigue-friendly reading)', () => {
  // Pick a topic that carries a figure so hide/show can be asserted.
  const topic = Object.values(SYMPTOM_MAP).find((t) => t.figure) ?? SYMPTOM_MAP['fatigue-and-stamina'];

  it('hides figures and related links, enlarges prose, and remembers the choice', async () => {
    const user = userEvent.setup();
    render(<TopicView topic={topic} />);

    const toggle = screen.getByRole('button', { name: /focus view/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    // Default view: the illustration is present.
    expect(document.querySelector('figure')).not.toBeNull();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem('rhs-focus-mode')).toBe('1');
    expect(document.querySelector('figure')).toBeNull();
    expect(document.querySelector('.reader-focus')).not.toBeNull();

    // Clinical safety content must remain visible in focus view.
    expect(screen.getByText(/Sources and review/i)).toBeInTheDocument();

    await user.click(toggle);
    expect(window.localStorage.getItem('rhs-focus-mode')).toBe('0');
    expect(document.querySelector('figure')).not.toBeNull();
  });

  it('restores the saved preference on mount', () => {
    window.localStorage.setItem('rhs-focus-mode', '1');
    render(<TopicView topic={topic} />);
    const toggle = screen.getByRole('button', { name: /focus view/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(document.querySelector('figure')).toBeNull();
  });
});
