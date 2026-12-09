/**
 * Remaining original SVG schematics, used only where no properly licensed
 * anatomical illustration exists (tinnitus, illustrative audiogram, facial
 * movement teaching drawing, eye closure, synkinesis, nerve healing).
 * Each is labelled as an original, simplified drawing – not to scale –
 * with the full explanation beside it in the figure caption.
 */
export function TinnitusWave() {
  const bars = [18, 30, 46, 62, 84, 96, 110, 96, 84, 62, 46, 30, 18, 30, 46, 62, 84, 100, 112, 100, 84, 62, 46, 30, 18];
  return (
    <svg viewBox="0 0 520 190" className="ill ill--tinnitus" role="img"
      aria-label="A stylised waveform of varying height representing a constant ringing or buzzing sound. This is a visual metaphor, not a recording and not what every person with tinnitus hears.">
      <line className="ill-line" x1="12" y1="120" x2="508" y2="120" />
      {bars.map((h, i) => {
        const x = 18 + i * 20;
        return <rect key={i} className="ill-wave-bar" x={x} y={120 - h} width="12" height={h * 2} rx="6" style={{ animationDelay: `${i * 90}ms` }} />;
      })}
      <text x="260" y="176" className="ill-foot" textAnchor="middle">Visual metaphor only – tinnitus is not a real external sound, and it sounds different to everyone</text>
    </svg>
  );
}

export function HearingLossChart() {
  const normal = [20, 15, 15, 20, 25, 30, 30];
  const ssnhl = [55, 60, 55, 50, 45, 45, 40];
  const freqs = ['250', '500', '1k', '2k', '4k', '6k', '8k'];
  const y = (db: number) => 24 + db * 1.5;
  const pts = (arr: number[]) => arr.map((db, i) => `${40 + i * 70},${y(db)}`).join(' ');
  return (
    <svg viewBox="0 0 520 260" className="ill ill--audiogram" role="img"
      aria-label="Illustrative audiogram comparing typical hearing thresholds with an example of one-sided sensorineural hearing loss. It is a simplified teaching chart, not an audiogram of any real person.">
      {[0, 20, 40, 60, 80, 100].map((db) => (
        <g key={db}>
          <line className="ill-grid" x1="40" y1={y(db)} x2="490" y2={y(db)} />
          <text x="8" y={y(db) + 4} className="ill-tag">{db}</text>
        </g>
      ))}
      {freqs.map((f, i) => (
        <text key={f} x={40 + i * 70} y="238" className="ill-tag" textAnchor="middle">{f}</text>
      ))}
      <text x="6" y="14" className="ill-tag">dB HL</text>
      <polyline className="ill-plot ill-plot--normal" points={pts(normal)} />
      <polyline className="ill-plot ill-plot--loss" points={pts(ssnhl)} strokeDasharray="7 5" />
      <text x="330" y="40" className="ill-tag ill-tag--normal">— typical hearing</text>
      <text x="330" y="58" className="ill-tag ill-tag--loss">- - illustrative sensorineural loss</text>
      <text x="260" y="252" className="ill-foot" textAnchor="middle">Frequency (Hz) · illustrative only – not a clinical measurement</text>
    </svg>
  );
}

export function FacialMovementSvg() {
  return (
    <svg viewBox="0 0 520 300" className="ill ill--face" role="img"
      aria-label="Simplified front view of a face showing one side moving normally and the other side with weaker movement: a flatter smile and a less-closing eye. A teaching illustration, not a picture of any real person.">
      {/* face outline */}
      <ellipse className="ill-fill-soft" cx="260" cy="150" rx="120" ry="135" />
      {/* centre line */}
      <line className="ill-midline" x1="260" y1="18" x2="260" y2="282" />
      {/* eyes */}
      <path className="ill-line-strong" d="M176 128 h56" />
      <path className="ill-line-strong" d="M288 128 q28 8 56 0" />
      <circle className="ill-fill-dot-dark" cx="204" cy="128" r="4" />
      <circle className="ill-fill-dot-dark" cx="316" cy="130" r="4" />
      {/* brows */}
      <path className="ill-line-strong" d="M178 106 q26 -8 52 0" />
      <path className="ill-line-strong" d="M292 108 q26 2 50 6" />
      {/* nose + mouth */}
      <path className="ill-line" d="M252 150 v28 M244 178 h32" />
      <path className="ill-line-strong" d="M204 232 q30 18 62 8 M268 238 q30 -2 56 -22" />
      <text x="150" y="296" className="ill-foot" textAnchor="middle">one side: moves normally</text>
      <text x="370" y="296" className="ill-foot" textAnchor="middle">one side: weaker movement</text>
    </svg>
  );
}

export function EyeClosureSvg() {
  return (
    <svg viewBox="0 0 520 210" className="ill ill--eye" role="img"
      aria-label="Two eyes: one closes fully, the other cannot close completely, leaving the eye exposed and dry. This is why eye protection matters after facial weakness.">
      {/* healthy closed eye */}
      <g>
        <path className="ill-fill-soft" d="M60 40 h140 v120 h-140 Z" rx="12" />
        <path className="ill-line-strong" d="M78 118 q42 22 104 0" />
        <text x="130" y="188" className="ill-foot" textAnchor="middle">Healthy: closes fully – tear film protected</text>
      </g>
      {/* weak eye */}
      <g>
        <path className="ill-fill-soft" d="M310 40 h140 v120 h-140 Z" rx="12" />
        <path className="ill-eye-open" d="M330 112 q40 -18 80 0 q-40 12 -80 0 Z" />
        <circle className="ill-fill-dot-dark" cx="370" cy="108" r="9" />
        <path className="ill-tear" d="M346 124 q6 14 2 22 M388 126 q4 10 0 16" />
        <text x="380" y="188" className="ill-foot" textAnchor="middle">Weak: cannot fully close – use drops + night taping</text>
      </g>
    </svg>
  );
}

export function SynkinesisSvg() {
  return (
    <svg viewBox="0 0 520 230" className="ill ill--synkinesis" role="img"
      aria-label="How synkinesis develops: after nerve fibres regrow to the wrong targets, closing the eye may happen when smiling, because signals get crossed.">
      <text x="18" y="26" className="ill-step-title">Intended</text>
      <rect className="ill-step" x="18" y="40" width="110" height="52" rx="10" />
      <text x="73" y="70" className="ill-step-sub" textAnchor="middle">smile</text>
      <path className="ill-nerve-thin" d="M132 66 C 190 66 210 66 262 66" />
      <rect className="ill-step" x="266" y="40" width="120" height="52" rx="10" />
      <text x="326" y="70" className="ill-step-sub" textAnchor="middle">mouth muscles move</text>

      <text x="18" y="140" className="ill-step-title">After mis-wired healing</text>
      <rect className="ill-step ill-step--warn" x="18" y="154" width="110" height="52" rx="10" />
      <text x="73" y="184" className="ill-step-sub" textAnchor="middle">smile</text>
      <path className="ill-nerve-thin ill-nerve--cross" d="M132 180 C 200 180 220 140 262 128" />
      <rect className="ill-step ill-step--warn" x="266" y="102" width="150" height="52" rx="10" />
      <text x="341" y="132" className="ill-step-sub" textAnchor="middle">eye closes a little too</text>
    </svg>
  );
}

export function NerveDamageSvg() {
  return (
    <svg viewBox="0 0 520 230" className="ill ill--nervedamage" role="img"
      aria-label="Cross-section of a facial nerve: some fibres are intact, some are damaged, and regrowing fibres sometimes connect to the wrong target – the basis of synkinesis and incomplete recovery.">
      {/* intact */}
      <circle className="ill-nerve-outer" cx="110" cy="110" r="78" />
      {[[-30, -20], [8, -34], [36, -8], [-36, 22], [4, 12], [30, 30], [2, -8], [-8, 40], [40, 28], [-24, -44]].map(([dx, dy], i) => (
        <circle key={i} className="ill-fiber" cx={110 + dx} cy={110 + dy} r="9.5" />
      ))}
      <text x="110" y="222" className="ill-foot" textAnchor="middle">Intact fibres signal cleanly</text>
      {/* damaged */}
      <circle className="ill-nerve-outer ill-nerve-outer--damaged" cx="310" cy="110" r="78" />
      {[[-30, -20, 'ok'], [8, -34, 'bad'], [36, -8, 'ok'], [-36, 22, 'bad'], [4, 12, 'bad'], [30, 30, 'ok'], [2, -8, 'ok'], [-8, 40, 'bad'], [40, 28, 'ok'], [-24, -44, 'ok']].map(([dx, dy, s], i) => (
        <circle key={i} className={s === 'ok' ? 'ill-fiber' : 'ill-fiber--damaged'} cx={Number(310) + Number(dx)} cy={110 + Number(dy)} r="9.5" />
      ))}
      <text x="310" y="222" className="ill-foot" textAnchor="middle">Injured / mis-wired fibres signal weakly or wrongly</text>
    </svg>
  );
}

export const ILLUSTRATIONS = {
  tinnitus: TinnitusWave,
  'hearing-loss': HearingLossChart,
  'facial-movement': FacialMovementSvg,
  'eye-closure': EyeClosureSvg,
  synkinesis: SynkinesisSvg,
  'nerve-damage': NerveDamageSvg,
} as const;

export type IllustrationKey = keyof typeof ILLUSTRATIONS;
