'use client';

import { useEffect } from 'react';

// Some browsers suppress the dialog without sending afterprint. A route
// change must never carry a worksheet's print-only layout to another page.
export default function usePrintSection(flag) {
  useEffect(() => {
    const reset = () => { delete document.documentElement.dataset[flag]; };
    const media = window.matchMedia('print');
    const onMediaChange = event => { if (!event.matches) reset(); };
    media.addEventListener('change', onMediaChange);
    window.addEventListener('afterprint', reset);
    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('afterprint', reset);
      reset();
    };
  }, [flag]);

  return () => {
    // A non-blocking print dialog may still be open when print() returns.
    // Keep an active preview until afterprint or the end of print media.
    let started = false;
    const markStarted = () => { started = true; };
    window.addEventListener('beforeprint', markStarted, { once: true });
    const data = document.documentElement.dataset;
    data[flag] = 'true';
    try {
      window.print();
    } catch (error) {
      delete data[flag];
      throw error;
    } finally {
      window.removeEventListener('beforeprint', markStarted);
      if (!started && !window.matchMedia('print').matches) delete data[flag];
    }
  };
}
