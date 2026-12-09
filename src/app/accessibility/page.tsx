import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Accessibility statement',
  description: 'Accessibility features, standards and known limitations of this website.',
};

export default function AccessibilityPage() {
  return (
    <div className="wrap page-header">
      <h1>Accessibility statement</h1>
      <div className="content">
        <p className="summary">
          This site is built for people who may be exhausted, in pain, deaf in one ear, sensitive
          to light or sound, or struggling to concentrate. Accessibility is a core requirement,
          not an afterthought.
        </p>

        <h2 className="section-title">Features you can use right now</h2>
        <ul>
          <li><strong>Text size:</strong> the “A A” button in the header cycles normal, larger and largest text.</li>
          <li><strong>Simple reading mode:</strong> shortens line length, enlarges body text and hides clutter.</li>
          <li><strong>Focus view on articles:</strong> the “Focus view” button at the top of every article hides figures and related links and enlarges prose for very tired days. Safety information (sources, urgent-care notes, questions to ask your doctor) always stays visible. Your choice is stored on this device.</li>
          <li><strong>Light and dark themes</strong>, plus following your system preference by default.</li>
          <li><strong>Reading levels:</strong> every medical page offers quick explanation, plain English and more detail.</li>
          <li><strong>Read-aloud:</strong> visible Play, Pause and Stop controls on every article — it never starts by itself, and the page explains it clearly if your browser does not support it.</li>
          <li><strong>Skip link</strong> to main content, visible focus outlines on every interactive element.</li>
          <li><strong>Keyboard navigation</strong> throughout, including menus, tools and quizzes.</li>
          <li><strong>Large touch targets</strong> (buttons and controls are at least about 44px tall) and mobile-first layouts.</li>
          <li><strong>Reduced motion respected:</strong> animations are minimal and switch off if your system asks for reduced motion.</li>
          <li><strong>No autoplay</strong> audio, video or sound effects; no flashing content.</li>
          <li><strong>Clear headings, short paragraphs, plain language</strong> and consistent navigation with an easy return to the main menu.</li>
          <li><strong>Save and resume:</strong> your tool entries and pathway progress persist on your device without an account.</li>
        </ul>

        <h2 className="section-title">Standards and testing</h2>
        <p>
          The site targets <strong>WCAG 2.2 Level AA</strong>. It has been checked with automated
          accessibility tests (axe-core) on key components, manual keyboard traversal of the main
          journeys, and colour-contrast review of the light and dark themes. Some things automated
          tools cannot judge — like whether language is genuinely simple — are addressed in the
          writing itself and remain an ongoing concern.
        </p>

        <h2 className="section-title">Known limitations</h2>
        <ul>
          <li>
            Read-aloud depends on your browser’s speech synthesis. Where it is unavailable the page
            says so instead of showing broken controls.
          </li>
          <li>
            Live captions and speech-to-text apps are recommended in our guides, but their accuracy
            varies by device and accent — we say so rather than promising perfection.
          </li>
          <li>
            Third-party content linked from this site (GOV.UK, NHS pages) is not under our control.
          </li>
          <li>
            If you find a barrier, please tell us through the GitHub repository — accessibility
            problems are treated as bugs.
          </li>
        </ul>

        <h2 className="section-title">Quick checks you can run yourself</h2>
        <ul>
          <li>Unplug your mouse and Tab through the homepage: every card, button and form should be reachable with a visible focus ring.</li>
          <li>Turn on your operating system’s “reduce motion” setting: animations should stop.</li>
          <li>Zoom your browser to 200%: content should reflow without horizontal scrolling on mobile widths.</li>
          <li>Switch to dark theme at night: text should remain comfortably readable.</li>
        </ul>
      </div>
      <p style={{ marginTop: '1.5rem' }}>
        <Link href="/">↩ Return to the main menu</Link>
      </p>
    </div>
  );
}
