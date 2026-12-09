/**
 * Remaining original SVG schematics, used only where no properly licensed
 * anatomical illustration exists (tinnitus waveform, illustrative audiogram,
 * eye-closure teaching drawing, synkinesis).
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

export const ILLUSTRATIONS = {
  tinnitus: TinnitusWave,
  'hearing-loss': HearingLossChart,
  'eye-closure': EyeClosureSvg,
  synkinesis: SynkinesisSvg,
} as const;

export type IllustrationKey = keyof typeof ILLUSTRATIONS;
