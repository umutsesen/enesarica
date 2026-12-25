'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { clickProperties } from './analytics-policy.mjs';

function record(name, placement) {
  const properties = clickProperties(window.location.pathname, placement);
  if (properties) track(name, properties);
}

function onClick(event) {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link) return;
  const placement = link.dataset.placement ||
    (link.closest('footer') ? 'footer' : link.closest('header') ? 'header' : 'body');
  if (link.protocol === 'tel:') record('phone_click', placement);
  else if (link.protocol === 'mailto:') record('email_click', placement);
  else if (link.hostname === 'wa.me') record('whatsapp_click', placement);
  else if (link.hostname === 'www.google.com' && link.pathname.startsWith('/maps/')) {
    record('directions_click', placement);
  }
}

export default function TrackClicks() {
  useEffect(() => {
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
    };
  }, []);
  return null;
}
