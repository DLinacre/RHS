'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSettings } from './Providers';

const NAV = [
  { href: '/knowledge', label: 'Knowledge centre' },
  { href: '/anatomy', label: 'Anatomy' },
  { href: '/symptoms', label: 'Symptoms' },
  { href: '/living', label: 'Living with it' },
  { href: '/benefits', label: 'Benefits' },
  { href: '/family', label: 'Family & carers' },
  { href: '/support', label: 'Get support' },
  { href: '/tools', label: 'Tools' },
];

export function SiteHeader() {
  const { theme, setTheme, textScale, setTextScale, simplified, setSimplified } = useSettings();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  const effectiveTheme =
    theme === 'system'
      ? typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link href="/" className="brand" aria-label="Ramsay Hunt – The Understanding Hub, home">
          <span className="brand__mark" aria-hidden="true">
          RHS
          </span>
          <span>
            Ramsay Hunt <span className="brand__sub">Understanding Hub</span>
          </span>
        </Link>

        <button
          type="button"
          className="tool-btn nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close menu' : 'Menu'}
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href || pathname.startsWith(item.href + '/') ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/urgent" onClick={() => setOpen(false)}>
            Urgent help
          </Link>
        </nav>

        <div className="header-tools">
          <form
            className="search-form"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/search?q=${encodeURIComponent(query.trim())}`);
            }}
          >
            <label className="visually-hidden" htmlFor="site-search">
              Search this site
            </label>
            <input
              id="site-search"
              type="search"
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="tool-btn" aria-label="Search">
              Search
            </button>
          </form>

          <button
            type="button"
            className="tool-btn"
            aria-pressed={effectiveTheme === 'dark'}
            onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
            title="Switch between light and dark theme"
          >
            {effectiveTheme === 'dark' ? 'Light theme' : 'Dark theme'}
          </button>

          <button
            type="button"
            className="tool-btn"
            aria-pressed={textScale !== '1'}
            onClick={() => setTextScale(textScale === '1' ? '1.15' : textScale === '1.15' ? '1.3' : '1')}
            title="Cycle text size: normal, larger, largest"
          >
            A<span aria-hidden="true">A</span>
            <span className="visually-hidden">Text size (currently {textScale === '1' ? 'normal' : textScale === '1.15' ? 'larger' : 'largest'})</span>
          </button>

          <button
            type="button"
            className="tool-btn"
            aria-pressed={simplified}
            onClick={() => setSimplified(!simplified)}
            title="Simplified reading mode: bigger text, shorter lines, less clutter"
          >
            Simple reading
          </button>
        </div>
      </div>
    </header>
  );
}
