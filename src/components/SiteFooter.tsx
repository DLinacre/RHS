import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>Ramsay Hunt – The Understanding Hub</h2>
          <p className="muted">
            An independent patient-support resource for people affected by Ramsay Hunt syndrome,
            their families and carers. Educational information only – not a substitute for
            professional medical advice.
          </p>
          <p className="small muted mb-0">
            Content reviewed 9 December 2026 against the sources listed on each page.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li>
              <Link href="/">Start here</Link>
            </li>
            <li>
              <Link href="/knowledge">Knowledge centre</Link>
            </li>
            <li>
              <Link href="/symptoms">Symptom library</Link>
            </li>
            <li>
              <Link href="/living">Living with it</Link>
            </li>
            <li>
              <Link href="/search">Search</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Tools & support</h2>
          <ul>
            <li>
              <Link href="/support">Get support with RHS</Link>
            </li>
            <li>
              <Link href="/tools/tracker">Symptom tracker</Link>
            </li>
            <li>
              <Link href="/tools/reports">Report generator</Link>
            </li>
            <li>
              <Link href="/tools/appointments">Appointment preparation</Link>
            </li>
            <li>
              <Link href="/benefits">UK benefits</Link>
            </li>
            <li>
              <Link href="/family">Family & carers</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>About this site</h2>
          <ul>
            <li>
              <Link href="/urgent">When to get urgent help</Link>
            </li>
            <li>
              <Link href="/sources">Sources & research policy</Link>
            </li>
            <li>
              <Link href="/glossary">Glossary</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy & your data</Link>
            </li>
            <li>
              <Link href="/accessibility">Accessibility</Link>
            </li>
            <li>
              <Link href="/disclaimer">Medical disclaimer</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
