import { resolveRef } from '@/content';

/** Renders related-content links; unknown slugs are silently skipped (no dead links). */
export function RelatedLinks({ slugs, heading = 'Related information' }: { slugs: string[]; heading?: string }) {
  const links = slugs.map((s) => ({ slug: s, resolved: resolveRef(s) })).filter((l) => l.resolved);
  if (links.length === 0) return null;
  return (
    <nav aria-label={heading} style={{ marginTop: '2rem' }}>
      <h2 style={{ fontSize: '1.1rem' }}>{heading}</h2>
      <div className="chips">
        {links.map(({ slug, resolved }) => (
          <a key={slug} className="chip" href={resolved!.url}>
            {resolved!.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
