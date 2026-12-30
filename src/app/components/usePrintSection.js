'use client';

import { useEffect } from 'react';

// Some browsers suppress the dialog without sending afterprint. A route
// change must never carry a worksheet's print-only layout to another page.
export default function usePrintSection(flag) {
  useEffect(() => {
    const reset = () => { delete document.documentElement.dataset[flag]; };
    window.addEventListener('afterprint', reset);
    return () => {
      window.removeEventListener('afterprint', reset);
      reset();
    };
  }, [flag]);

  return () => {
    document.documentElement.dataset[flag] = 'true';
    try {
      window.print();
    } catch (error) {
      delete document.documentElement.dataset[flag];
      throw error;
    }
  };
}
