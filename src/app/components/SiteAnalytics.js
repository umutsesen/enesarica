'use client';

import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import TrackClicks from './TrackClicks';
import { analyticsAllowed, setAnalyticsAllowed, sanitizeEvent } from './analytics-policy.mjs';
import styles from './SiteAnalytics.module.css';

const preference = 'site-statistics-v1';

function beforeSend(event) {
  // The downloaded client can remain active after React unmounts.
  if (!analyticsAllowed()) return null;
  return sanitizeEvent(event, window.location.origin, document.referrer);
}

export default function SiteAnalytics() {
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved;
    try { saved = sessionStorage.getItem(preference); } catch { /* Optional storage. */ }
    if (!['yes', 'no'].includes(saved)) saved = null;
    setAnalyticsAllowed(saved === 'yes');
    setChoice(saved);
    setOpen(!saved);
  }, []);

  function choose(value) {
    setAnalyticsAllowed(value === 'yes');
    setChoice(value);
    setOpen(false);
    try { sessionStorage.setItem(preference, value); } catch { /* Use in-memory choice. */ }
  }

  return (
    <>
      {choice === 'yes' && (
        <>
          <Analytics beforeSend={beforeSend} />
          <TrackClicks />
        </>
      )}
      {open ? (
        <aside className={styles.panel} aria-label="İsteğe bağlı istatistikler">
          <p>Sayfa türlerini ve tıklamaları Vercel ile toplu olarak ölçmemize izin verir misiniz? Teknik veriler yurt dışında işlenebilir. <a href="/gizlilik-politikasi">Gizlilik bilgileri</a></p>
          <div className={styles.options}>
            <button type="button" onClick={() => choose('no')}>Reddet</button>
            <button type="button" onClick={() => choose('yes')}>Kabul et</button>
          </div>
        </aside>
      ) : choice && (
        <div className={styles.settings}>
          <button type="button" onClick={() => setOpen(true)}>
            İstatistik tercihini değiştir ({choice === 'yes' ? 'açık' : 'kapalı'})
          </button>
        </div>
      )}
    </>
  );
}
