import type { Metadata } from 'next';
import Link from 'next/link';
import { PrivacyManager } from '@/components/PrivacyManager';

export const metadata: Metadata = {
  title: 'Privacy and your data',
  description:
    'What this site stores on your device, what it never collects, and how to export or delete everything.',
};

export default function PrivacyPage() {
  return (
    <div className="wrap page-header">
      <h1>Privacy and your data</h1>
      <p className="summary">
        This site is designed so that your health information never leaves your device. There is
        no account, no server-side storage of personal data, and no advertising or analytics on
        anything you enter.
      </p>

      <div className="content">
        <section>
          <h2 className="section-title">What is stored, and where</h2>
          <p>
            Anything you enter into the personal tools (symptom tracker entries, generated reports,
            appointment checklists, saved questions, notes, reminders and learning progress) is
            saved in <strong>this browser’s local storage on this device</strong> — under keys
            beginning with <code>rhs.</code>.
          </p>
          <ul>
            <li>It is not sent to us or to any third party.</li>
            <li>It is not used for analytics, profiling or advertising.</li>
            <li>It is not visible to other people unless they use this same browser profile.</li>
            <li>Clearing your browser data, or using the controls on this page, removes it.</li>
          </ul>
        </section>

        <section>
          <h2 className="section-title">What is never collected</h2>
          <ul>
            <li>No names, email addresses or account details — there is no registration.</li>
            <li>No symptom data, reports or health information transmitted to external services.</li>
            <li>No personal health information sent to AI services or third-party APIs.</li>
            <li>No cookies for tracking. The site works without any cookies at all.</li>
            <li>
              Read-aloud uses your browser’s built-in speech engine on your device; no audio is
              recorded or uploaded.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="section-title">What the website does receive</h2>
          <p>
            Like any website, the server handling this site receives standard technical request
            data (such as the page requested and the time) as part of delivering pages. That is
            infrastructure logging, not health data — and none of the information you type into the
            tools is part of it. External source links (NHS, GOV.UK etc.) leave our site when you
            click them; their own privacy policies then apply.
          </p>
        </section>

        <section>
          <h2 className="section-title">A note on security claims</h2>
          <p>
            Data in local storage is protected by your browser’s normal sandboxing and by the
            security of your device — it is <strong>not</strong> end-to-end encrypted by this
            application, and we do not claim that it is. If your device is shared or unencrypted,
            treat local data accordingly: use the export and delete controls below before lending
            or disposing of a device.
          </p>
        </section>

        <section>
          <h2 className="section-title">Export and delete your data</h2>
          <p>
            You can review, export and remove everything this site stores on your device using the
            controls below — no account, no email, no waiting.
          </p>
          <PrivacyManager />
        </section>

        <section>
          <h2 className="section-title">Offline behaviour</h2>
          <p>
            After your first visit, a service worker caches pages you have opened so you can read
            them offline. That cache lives in your browser like any other site data and is removed
            by your browser’s “clear site data” or by uninstalling the app if you installed it as a
            PWA. Personal tool data is stored separately from the cache and is never put into the
            offline cache of other sites.
          </p>
        </section>
      </div>

      <p style={{ marginTop: '1.5rem' }}>
        <Link href="/">↩ Return to the main menu</Link>
      </p>
    </div>
  );
}
