'use client';

/**
 * Original, hand-drawn schematic of the human ear with interactive structures.
 * Not to scale – an educational simplification checked against NHS/NINDS and
 * anatomical references. Every region is a real <button>-operable shape when
 * interactive, and purely decorative (role="img") otherwise.
 */

export type EarViewMode = 'normal' | 'rhs';

interface Props {
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  /** 'interactive' enables click/keyboard selection; static adds nothing. */
  interactive?: boolean;
  view?: EarViewMode;
  zoom?: number;
}

const STRUCTURE_IDS = [
  'pinna', 'ear-canal', 'eardrum', 'malleus', 'incus', 'stapes', 'eustachian-tube',
  'middle-cavity', 'cochlea', 'semicircular-canals', 'vestibule', 'utricle-saccule',
  'vestibular-nerve', 'cochlear-nerve', 'facial-nerve', 'geniculate-ganglion',
  'internal-auditory-canal', 'brainstem',
] as const;

export type EarStructureId = (typeof STRUCTURE_IDS)[number];

export function EarAnatomySvg({ selectedId, onSelect, interactive = false, view = 'normal', zoom = 1 }: Props) {
  const selectable = interactive && typeof onSelect === 'function';
  const cls = (id: string, base: string) =>
    `${base} ill-shape${selectable ? ' ill-shape--interactive' : ''}${selectedId === id ? ' ill-shape--selected' : ''}${
      view === 'rhs' ? ' ill-shape--rhs-on' : ''
    }`;
  const pick = (id: string) => () => selectable && onSelect?.(id);
  const key = (id: string) => (e: React.KeyboardEvent) => {
    if (!selectable) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(id);
    }
  };
  const shapeProps = (id: string, label: string) =>
    selectable
      ? {
          className: cls(id, 'ill-click'),
          role: 'button' as const,
          tabIndex: 0,
          'aria-label': label,
          'aria-pressed': selectedId === id,
          onClick: pick(id),
          onKeyDown: key(id),
        }
      : { className: cls(id, 'ill-static') };

  const rhs = view === 'rhs';

  return (
    <svg
      viewBox="0 0 520 560"
      className="ill ill--ear"
      role={selectable ? 'group' : 'img'}
      aria-label={
        selectable
          ? 'Interactive diagram of the human ear. Use the structure list or click parts of the diagram to explore.'
          : 'Simplified schematic of the human ear: outer ear, ear canal, eardrum, middle-ear ossicles, cochlea, semicircular canals, vestibule and the facial and hearing nerves travelling to the brainstem.'
      }
    >
      <g style={{ transform: `scale(${zoom})`, transformOrigin: '260px 280px', transition: 'transform 180ms ease' }}>
        {/* ===== region captions ===== */}
        <text x="30" y="22" className="ill-region">OUTER EAR</text>
        <text x="212" y="22" className="ill-region">MIDDLE EAR</text>
        <text x="330" y="22" className="ill-region">INNER EAR + NERVES</text>

        {/* ===== pinna ===== */}
        <g {...shapeProps('pinna', 'Pinna, the visible outer ear')}>
          <path
            className="ill-fill-soft"
            d="M74 96c-34 0-52 30-52 66 0 26 8 44 6 66-2 22-14 26-12 46 2 16 20 20 30 8 8-9 6-22 12-34 8-16 22-22 22-58 0-58-16-94-16-94Z"
          />
          <path className="ill-line" d="M64 128c-16 10-22 34-18 58M74 116c-22 8-32 36-26 70" />
          <path className="ill-line" d="M70 250c-6 10-4 24 4 30" />
        </g>

        {/* ===== ear canal ===== */}
        <g {...shapeProps('ear-canal', 'Ear canal')}>
          <path
            className="ill-fill-canal"
            d="M96 158h118c10 0 14 10 12 18s-8 16-18 16H96c-8 0-12-8-12-17s4-17 10-17Z"
          />
        </g>

        {/* ===== eardrum ===== */}
        <g {...shapeProps('eardrum', 'Eardrum (tympanic membrane)')}>
          <ellipse className="ill-fill-membrane" cx="232" cy="175" rx="6" ry="34" transform="rotate(12 232 175)" />
        </g>

        {/* ===== middle-ear cavity ===== */}
        <g {...shapeProps('middle-cavity', 'Middle-ear cavity')}>
          <path
            className="ill-fill-cavity"
            d="M238 128c26-8 52 6 56 34 3 22-6 40-22 52 6 14 4 30-8 40-14 12-38 8-48-8-8-12-6-28 2-40-14-10-22-30-20-54 2-18 14-34 40-24Z"
            opacity="0.75"
          />
        </g>

        {/* ===== ossicles: malleus, incus, stapes ===== */}
        <g {...shapeProps('malleus', 'Malleus, the hammer bone')}>
          <circle className="ill-fill-bone" cx="246" cy="168" r="7" />
          <path className="ill-line" d="M246 175 L252 196" />
        </g>
        <g {...shapeProps('incus', 'Incus, the anvil bone')}>
          <circle className="ill-fill-bone" cx="266" cy="163" r="7" />
          <path className="ill-line" d="M266 170 L272 190" />
        </g>
        <g {...shapeProps('stapes', 'Stapes, the stirrup bone')}>
          <path className="ill-fill-bone" d="M278 184 L292 178 L292 190 L278 190 Z" />
          <ellipse className="ill-fill-membrane" cx="296" cy="184" rx="3" ry="9" />
        </g>

        {/* ===== eustachian tube ===== */}
        <g {...shapeProps('eustachian-tube', 'Eustachian tube')}>
          <path className="ill-fill-tube" d="M248 236c22 6 46 20 58 44 4 8-6 14-12 8-14-16-34-28-52-34-8-2-10-14 6-18Z" />
        </g>

        {/* ===== semicircular canals ===== */}
        <g {...shapeProps('semicircular-canals', 'Semicircular canals')}>
          <path className="ill-fill-inner" d="M322 74c10-22 44-22 52 0 6 18-8 30-26 32 18 2 30 16 26 32-4 14-26 16-38 6l-8-18c-8-18 4-40-6-52Z" />
          <path className="ill-line" d="M336 78a14 14 0 0 1 24 0M330 128a12 12 0 0 0 22 6" />
        </g>

        {/* ===== vestibule ===== */}
        <g {...shapeProps('vestibule', 'Vestibule')}>
          <ellipse className="ill-fill-inner" cx="346" cy="168" rx="16" ry="18" />
        </g>
        {/* ===== utricle and saccule ===== */}
        <g {...shapeProps('utricle-saccule', 'Utricle and saccule')}>
          <circle className="ill-fill-dot" cx="341" cy="161" r="4.5" />
          <circle className="ill-fill-dot" cx="352" cy="175" r="4.5" />
        </g>

        {/* ===== cochlea ===== */}
        <g {...shapeProps('cochlea', 'Cochlea')}>
          <path
            className="ill-fill-cochlea"
            d="M362 214a26 26 0 1 0-52 0 26 26 0 0 0 52 0Zm-8 0a18 18 0 1 1-36 0 18 18 0 0 1 36 0Zm-7 0a11 11 0 1 0-22 0 11 11 0 0 0 22 0Zm-5 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
          />
        </g>

        {/* ===== internal auditory canal (shared corridor) ===== */}
        <g {...shapeProps('internal-auditory-canal', 'Internal auditory canal')}>
          <path className="ill-iac" d="M388 118 L458 96 L462 150 L392 158 Z" />
        </g>

        {/* ===== brainstem ===== */}
        <g {...shapeProps('brainstem', 'Brainstem (pons)')}>
          <path className="ill-fill-brain" d="M472 66c26 0 40 26 40 76s-14 96-40 96c-10 0-14-10-12-22l4-50-4-76c-2-12 2-24 12-24Z" />
        </g>

        {/* ===== nerves: facial (CN VII) ===== */}
        <g {...shapeProps('facial-nerve', 'Facial nerve, cranial nerve seven')}>
          <path
            className="ill-nerve"
            d="M470 84 C 420 84 380 92 352 100 C 330 106 318 116 314 132 C 308 160 296 210 268 258"
          />
          <path className="ill-nerve-thin" d="M314 132 C 280 150 262 170 250 178" />
        </g>

        {/* ===== geniculate ganglion ===== */}
        <g {...shapeProps('geniculate-ganglion', 'Geniculate ganglion')}>
          <circle className={`ill-ganglion${rhs ? ' ill-ganglion--rhs' : ''}`} cx="352" cy="100" r="9" />
        </g>

        {/* ===== nerves: CN VIII split ===== */}
        <g {...shapeProps('cochlear-nerve', 'Cochlear nerve')}>
          <path className="ill-nerve" d="M462 138 C 430 140 400 150 372 176 C 356 192 344 200 334 206" />
        </g>
        <g {...shapeProps('vestibular-nerve', 'Vestibular nerve')}>
          <path className="ill-nerve" d="M462 122 C 430 124 400 120 366 128 C 348 132 336 142 330 152" />
        </g>

        {/* ===== RHS overlay ===== */}
        {rhs && (
          <g aria-hidden="true">
            <circle className="ill-rhs-glow" cx="352" cy="100" r="26" />
            <path className="ill-rhs-trace" d="M470 84 C 420 84 380 92 352 100 C 330 106 318 116 314 132 C 308 160 296 210 268 258" />
            <circle className="ill-rhs-glow" cx="334" cy="206" r="17" />
            <circle className="ill-rhs-glow" cx="330" cy="152" r="17" />
            <text x="292" y="52" className="ill-rhs-note">Virus wakes up here</text>
            <path className="ill-rhs-arrow" d="M330 54 L348 92" />
          </g>
        )}
      </g>
    </svg>
  );
}
