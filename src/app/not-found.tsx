import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap page-header" style={{ textAlign: 'center', paddingTop: '3rem' }}>
      <h1>Page not found</h1>
      <p className="summary" style={{ marginInline: 'auto' }}>
        The page you were looking for does not exist – it may have moved, or the link may be
        outdated.
      </p>
      <div className="btn-row" style={{ justifyContent: 'center' }}>
        <Link className="btn" href="/">
          Return to the main menu
        </Link>
        <Link className="btn btn--secondary" href="/search">
          Search this site
        </Link>
      </div>
    </div>
  );
}
