'use client';

import { useState } from 'react';
import { Icon } from '../Icons';

const ROWS = [
  { label: 'Dictate with live text' },
  { label: 'Import audio and video files' },
  { label: 'Live captions' },
  { label: 'Speaker labels and summaries' },
  { label: 'Translate to English' },
  { label: 'Search every transcript' },
  { label: 'Edit and play back' },
  { label: 'Export a file' },
  { label: 'Download an optional model', needs: true },
  { label: 'Buy or restore Pro', needs: true },
];

/* Airplane switch: only the two rows that really need a network change. */
export default function OfflineSection() {
  const [on, setOn] = useState(false);
  return (
    <div className="wrap offline-grid">
      <div className="offline-copy" data-r>
        <h2 id="offline-h">Airplane mode changes almost nothing.</h2>
        <p className="sub">The speech model runs on your phone, so recording, transcribing, captions, summaries and editing never need a connection. Try the switch.</p>
        <button className="switch" type="button" role="switch" aria-checked={on} onClick={() => setOn(!on)}>
          <span className="switch-ico"><Icon name="plane" /></span>
          <span className="switch-label">Airplane mode</span>
          <span className="switch-track"><span className="switch-thumb" /></span>
        </button>
      </div>
      <ul className="status-list" data-r aria-live="polite">
        {ROWS.map((row) => {
          const off = on && row.needs;
          return (
            <li key={row.label} className={row.needs ? 'needs' : undefined}>
              <span>{row.label}</span>
              <em className={`st ${off ? 'st-off' : 'st-ok'}`}>{off ? 'Needs a connection' : 'Works'}</em>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
