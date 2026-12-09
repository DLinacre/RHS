'use client';

/**
 * Original schematic of the facial nerve (CN VII) and its relationship to
 * the vestibulocochlear nerve (CN VIII), the geniculate ganglion and the
 * five branches across the face. Educational simplification – not to scale.
 */

export type NerveViewMode = 'normal' | 'rhs';
export type NerveSelection = 'cn7' | 'cn8' | 'geniculate' | 'branches';

interface Props {
  selected?: NerveSelection | null;
  onSelect?: (id: NerveSelection) => void;
  interactive?: boolean;
  view?: NerveViewMode;
}

export function NervePathSvg({ selected, onSelect, interactive = false, view = 'normal' }: Props) {
  const selectable = interactive && typeof onSelect === 'function';
  const cls = (id: NerveSelection, base: string) =>
    `${base} ill-shape${selectable ? ' ill-shape--interactive' : ''}${selected === id ? ' ill-shape--selected' : ''}`;
  const pick = (id: NerveSelection) => () => selectable && onSelect?.(id);
  const key = (id: NerveSelection) => (e: React.KeyboardEvent) => {
    if (!selectable) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(id);
    }
  };
  const sp = (id: NerveSelection, label: string) =>
    selectable
      ? {
          className: cls(id, 'ill-click'),
          role: 'button' as const,
          tabIndex: 0,
          'aria-label': label,
          'aria-pressed': selected === id,
          onClick: pick(id),
          onKeyDown: key(id),
        }
      : { className: cls(id, 'ill-static') };

  const rhs = view === 'rhs';

  return (
    <svg
      viewBox="0 0 520 430"
      className="ill ill--nerves"
      role={selectable ? 'group' : 'img'}
      aria-label={
        selectable
          ? 'Interactive diagram of the facial and hearing nerves. Click the facial nerve, the vestibulocochlear nerve, the geniculate ganglion or the facial branches.'
          : 'Simplified schematic showing the facial nerve from the pons through the internal auditory canal and geniculate ganglion to the face, alongside the vestibulocochlear nerve to the cochlea and balance organs.'
      }
    >
      {/* brainstem on the right */}
      <path className="ill-fill-brain" d="M470 30c28 0 42 40 42 110s-14 150-42 150c-12 0-16-12-13-26l5-74-5-134c-3-14 1-26 13-26Z" />
      <text x="455" y="420" className="ill-tag">brainstem (pons)</text>

      {/* CN VIII: vestibulocochlear */}
      <g {...sp('cn8', 'Vestibulocochlear nerve, cranial nerve eight – hearing and balance')}>
        <path className="ill-nerve ill-nerve--thick" d="M472 128 C 400 124 340 128 268 150 C 220 166 178 190 128 210" />
        <text x="120" y="196" className="ill-tag">to cochlea + balance organs</text>
      </g>

      {/* CN VII: facial nerve trunk */}
      <g {...sp('cn7', 'Facial nerve, cranial nerve seven')}>
        <path
          className="ill-nerve ill-nerve--conv"
          d="M472 96 C 400 92 336 96 300 108 C 268 119 244 128 214 148 C 178 172 146 210 118 262"
        />
        {/* motor root explanation line */}
      </g>

      {/* internal auditory canal window */}
      <rect className="ill-iac" x="292" y="86" width="80" height="66" rx="8" />
      <text x="286" y="80" className="ill-tag">internal auditory canal</text>

      {/* geniculate ganglion */}
      <g {...sp('geniculate', 'Geniculate ganglion – where the shingles virus reactivates')}>
        <circle className={`ill-ganglion${rhs ? ' ill-ganglion--rhs' : ''}`} cx="296" cy="110" r="13" />
        <text x="240" y="66" className="ill-tag">geniculate ganglion</text>
      </g>

      {/* facial branches fan across the face (left side) */}
      <g {...sp('branches', 'Facial nerve branches across the face')}>
        {/* face outline hint */}
        <path className="ill-face-hint" d="M52 96c-24 60-18 150 20 206 18 26 52 34 78 18" />
        {/* branch trajectories */}
        <path className="ill-nerve-thin" d="M118 262 C 90 250 66 236 44 214" />
        <path className="ill-nerve-thin" d="M118 262 C 86 258 62 250 40 240" />
        <path className="ill-nerve-thin" d="M118 262 C 92 268 70 268 48 262" />
        <path className="ill-nerve-thin" d="M118 262 C 96 280 76 286 56 288" />
        <path className="ill-nerve-thin" d="M118 262 C 104 286 92 302 84 320" />
        <text x="18" y="208" className="ill-tag">temporal</text>
        <text x="14" y="236" className="ill-tag">zygomatic</text>
        <text x="14" y="262" className="ill-tag">buccal</text>
        <text x="26" y="288" className="ill-tag">marginal mandibular</text>
        <text x="48" y="326" className="ill-tag">cervical</text>
        <text x="66" y="352" className="ill-tag">to facial muscles</text>
      </g>

      {/* RHS involvement overlay */}
      {rhs && (
        <g aria-hidden="true">
          <circle className="ill-rhs-glow" cx="296" cy="110" r="30" />
          <path className="ill-rhs-trace" d="M472 96 C 400 92 336 96 300 108 C 268 119 244 128 214 148 C 178 172 146 210 118 262" />
          <path className="ill-rhs-trace" d="M118 262 C 90 250 66 236 44 214" />
          <text x="238" y="40" className="ill-rhs-note">RHS: virus reactivates in the geniculate ganglion</text>
        </g>
      )}
    </svg>
  );
}
