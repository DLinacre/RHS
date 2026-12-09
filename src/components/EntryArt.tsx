/**
 * Small original pictograms for the homepage entry cards.
 * Flat, consistent 2px stroke style on the site's primary colour.
 * Decorative alongside the card's text label (aria-hidden).
 */
const S = {
  fill: 'none',
  stroke: 'var(--primary)',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 120 80" role="img" aria-label={label}>
      <rect x="2" y="2" width="116" height="76" rx="10" fill="var(--primary-soft)" stroke="none" aria-hidden="true" />
      {children}
    </svg>
  );
}

export function ArtEar() {
  return (
    <Frame label="Ear illustration">
      <path {...S} d="M52 18c-14 0-20 12-20 24 0 10 4 14 4 22 0 8-6 8-5 15 1 5 9 6 12 1 2-4 2-8 5-12" />
      <path {...S} d="M52 30c-7 0-10 6-10 12 0 6 3 8 3 13 0 5-3 5-2.4 9.5" />
    </Frame>
  );
}

export function ArtNerve() {
  return (
    <Frame label="Nerve pathway illustration">
      <circle {...S} cx="22" cy="40" r="7" />
      <path {...S} d="M29 40 C 45 40 48 22 66 22 L 96 22 M29 40 C 45 40 48 40 66 40 L 96 40 M29 40 C 45 40 48 58 66 58 L 96 58" />
      <circle {...S} cx="102" cy="22" r="3.5" fill="var(--primary)" />
      <circle {...S} cx="102" cy="40" r="3.5" fill="var(--primary)" />
      <circle {...S} cx="102" cy="58" r="3.5" fill="var(--primary)" />
    </Frame>
  );
}

export function ArtSymptoms() {
  return (
    <Frame label="Face illustration">
      <ellipse {...S} cx="60" cy="40" rx="26" ry="30" />
      <path {...S} d="M48 34 h8 M64 34 h8" />
      <path {...S} d="M50 52 q10 6 20 0" />
      <path {...S} d="M60 6 v8" strokeDasharray="3 3" />
    </Frame>
  );
}

export function ArtLongTerm() {
  return (
    <Frame label="Calendar and leaf illustration">
      <rect {...S} x="18" y="18" width="42" height="42" rx="6" />
      <path {...S} d="M18 32 h42 M30 12 v10 M48 12 v10" />
      <path {...S} d="M74 56c14 2 22-8 22-22-12 0-22 8-22 22Z" />
      <path {...S} d="M74 56c6-8 12-14 22-22" />
    </Frame>
  );
}

export function ArtEveryday() {
  return (
    <Frame label="House and sound waves illustration">
      <path {...S} d="M20 40 L48 16 L76 40" />
      <path {...S} d="M28 38 v22 h40 V38" />
      <path {...S} d="M86 34 q6 6 0 12 M94 28 q10 12 0 24" />
    </Frame>
  );
}

export function ArtFamily() {
  return (
    <Frame label="Two people talking illustration">
      <circle {...S} cx="38" cy="30" r="9" />
      <path {...S} d="M22 62 c0-12 8-18 16-18 s16 6 16 18" />
      <circle {...S} cx="78" cy="34" r="7" />
      <path {...S} d="M64 62 c0-9 6-13 14-13 s14 4 14 13" />
    </Frame>
  );
}

export function ArtAppointment() {
  return (
    <Frame label="Clipboard with checklist illustration">
      <rect {...S} x="34" y="14" width="52" height="54" rx="6" />
      <path {...S} d="M50 14 a10 6 0 0 1 20 0" />
      <path {...S} d="M46 34 h4 M46 46 h4 M46 58 h4" />
      <path {...S} d="M56 34 h22 M56 46 h22 M56 58 h14" />
    </Frame>
  );
}

export function ArtBenefits() {
  return (
    <Frame label="Scales of justice illustration">
      <path {...S} d="M60 14 v44 M44 62 h32 M60 22 L34 30 M60 22 L86 30" />
      <path {...S} d="M22 30 L34 52 L46 30 Z M74 30 L86 52 L98 30 Z" />
    </Frame>
  );
}
