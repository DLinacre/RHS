import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Medical disclaimer',
  description: 'Educational information only – important limits of this website.',
};

export default function DisclaimerPage() {
  return (
    <div className="wrap page-header">
      <h1>Medical disclaimer</h1>
      <div className="content">
        <div className="banner banner--urgent" role="note">
          <strong>This website provides educational information.</strong> It is not a substitute for
          professional medical advice, diagnosis or treatment. Always seek the advice of a
          qualified healthcare provider with any questions about a medical condition. Never
          disregard professional medical advice or delay seeking it because of something you have
          read here.
        </div>

        <h2 className="section-title">What this site does</h2>
        <ul>
          <li>Explains Ramsay Hunt syndrome and its symptoms in accessible language.</li>
          <li>Points to reputable sources so you can check anything yourself.</li>
          <li>Offers private, on-device tools for recording symptoms and preparing for appointments.</li>
          <li>Signposts when urgent medical help is needed.</li>
        </ul>

        <h2 className="section-title">What this site does not do</h2>
        <ul>
          <li>It does not diagnose conditions or rule anything out.</li>
          <li>It does not recommend treatments for individuals — treatment decisions must be made with appropriately qualified healthcare professionals who know your history.</li>
          <li>It cannot guarantee outcomes, recovery or eligibility for any benefit.</li>
          <li>It does not provide emergency assistance — in an emergency call 999.</li>
          <li>It does not replace your GP, ENT team, audiologist, therapist or any other professional involved in your care.</li>
        </ul>

        <h2 className="section-title">Accuracy and currency</h2>
        <p>
          Every medical page states when it was last reviewed and which sources it was checked
          against. Medical understanding changes; if you read something newer, discuss it with
          your clinical team rather than changing your care on the basis of any website —
          including this one. See our{' '}
          <Link href="/sources">sources and research policy</Link>.
        </p>

        <h2 className="section-title">Urgent situations</h2>
        <p>
          If you think you may be having a stroke or another emergency, call 999 immediately. For
          urgent advice, call NHS 111. See{' '}
          <Link href="/urgent">when to get urgent medical help</Link>.
        </p>

        <h2 className="section-title">Tools and records</h2>
        <p>
          Documents produced by the report generator and appointment tools contain only what you
          typed. Review them before use. They are not medical records and do not carry clinical
          authority on their own.
        </p>

        <h2 className="section-title">External links</h2>
        <p>
          Links to external websites (NHS, GOV.UK, charities, research) are provided for checking
          and further reading. We do not control their content, and their availability may change.
        </p>
      </div>
      <p style={{ marginTop: '1.5rem' }}>
        <Link href="/">↩ Return to the main menu</Link>
      </p>
    </div>
  );
}
