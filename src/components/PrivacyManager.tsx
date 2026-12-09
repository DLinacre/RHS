'use client';

import { useEffect, useState } from 'react';
import { clearAllAppData, exportAllAppData, listStoredEntries, storageAvailable, downloadFile } from '@/lib/storage';

/** Review, export and delete everything this site stores locally. */
export function PrivacyManager() {
  const [entries, setEntries] = useState<{ key: string; bytes: number }[]>([]);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const refresh = () => {
    setAvailable(storageAvailable());
    setEntries(listStoredEntries());
  };

  useEffect(refresh, []);

  const keyLabels: Record<string, string> = {
    'tracker.entries': 'Symptom tracker entries',
    'reports.draft': 'Report generator draft',
    'reports.saved': 'Saved reports',
    'appointments.current': 'Current appointment checklist',
    'appointments.saved': 'Saved appointment summaries',
    'progress.pathways': 'Learning pathway progress',
    'dashboard.reminders': 'Appointment reminders',
    'dashboard.questions': 'Saved questions',
    'dashboard.notes': 'Saved notes',
    settings: 'Display preferences (theme, text size)',
  };

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Stored on this device</h3>
      {available === null ? null : !available ? (
        <p className="muted">Local storage is not available in this browser context.</p>
      ) : entries.length === 0 ? (
        <p className="muted">
          <strong>No data recorded yet.</strong> Nothing from this site is stored in this browser.
        </p>
      ) : (
        <>
          <table className="data">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Size</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.key}>
                  <td>{keyLabels[e.key] ?? e.key}</td>
                  <td>{e.bytes < 1024 ? `${e.bytes} bytes` : `${(e.bytes / 1024).toFixed(1)} KB`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small muted" style={{ marginTop: '0.5rem' }}>
            Total: {entries.reduce((a, b) => a + b.bytes, 0)} bytes, stored only in this browser.
          </p>
        </>
      )}

      <div className="btn-row" style={{ marginTop: '1rem' }}>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            const data = exportAllAppData();
            downloadFile(
              `rhs-export-${new Date().toISOString().slice(0, 10)}.json`,
              JSON.stringify(data, null, 2),
              'application/json'
            );
            setMessage('Export downloaded as a JSON file.');
          }}
          disabled={entries.length === 0}
        >
          Export all my data (JSON)
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            refresh();
            setMessage('Refreshed the list above.');
          }}
        >
          Refresh list
        </button>
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => {
            if (
              window.confirm(
                'Delete ALL data this site has saved in this browser? This cannot be undone.'
              )
            ) {
              const removed = clearAllAppData();
              refresh();
              setMessage(`Deleted ${removed} item${removed === 1 ? '' : 's'}.`);
            }
          }}
          disabled={entries.length === 0}
        >
          Delete all my data
        </button>
      </div>
      {message && (
        <p role="status" style={{ marginTop: '0.75rem' }}>
          {message}
        </p>
      )}
    </div>
  );
}
