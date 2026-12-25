let allowed = false;
export const analyticsAllowed = () => allowed;
export function setAnalyticsAllowed(value) { allowed = value === true; }

// Only broad page groups may leave the browser. Never use a health topic as a dimension.
export function pageGroup(pathname) {
  if (pathname === '/') return 'home';
  if (/^\/(?:contactus|iletisim)$/.test(pathname)) return 'contact';
  if (/^\/hakkim(?:da|izda)$/.test(pathname)) return 'about';
  if (/^\/videolar(?:\/|$)/.test(pathname)) return 'video';
  if (/^\/(?:blog|hizmetler(?:imiz)?|calisma-alanlari|rehber|hastaliklar|sss)(?:\/|$)/.test(pathname)) return 'guide';
  return null;
}

const placements = new Set([
  'header', 'header-mobile', 'menu', 'floating', 'footer', 'hero', 'home', 'faq',
  'article-aside', 'article-side', 'contact', 'contact-head', 'contact-lines', 'contact-page',
  'guide', 'guide-side', 'home-visit', 'about-head', 'about-visit', 'topic-bar', 'topic-head',
  'topic-foot', 'topics-head', 'editorial', 'player', 'video', 'article', 'body',
]);

export function clickProperties(pathname, placement) {
  const page = pageGroup(pathname);
  return page ? { page, placement: placements.has(placement) ? placement : 'body' } : null;
}

const allowedEvents = new Set(["phone_click","email_click","whatsapp_click","directions_click"]);

export function sanitizeEvent(event, origin, referrer) {
  try {
    const url = new URL(event.url);
    const group = pageGroup(url.pathname);
    if (!group || url.origin !== origin || !['pageview', 'event'].includes(event.type)) return null;
    // The analytics client adds the document referrer separately. Drop detailed referrals.
    if (referrer && referrer !== new URL(referrer).origin + '/') return null;
    const safe = { type: event.type, url: origin + (group === 'home' ? '/' : '/' + group) };
    if (event.type === 'pageview') return safe;
    const name = event.payload?.name;
    if (!allowedEvents.has(name)) return null;
    const data = clickProperties(url.pathname, event.payload?.data?.placement);
    return { ...safe, payload: { name, data } };
  } catch {
    return null;
  }
}
