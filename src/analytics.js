import { GA4_MEASUREMENT_ID } from './config.js';

/**
 * Google Analytics 4, privacy-preserving setup.
 *
 * Nothing loads until a measurement ID is set in src/config.js.
 * Consent Mode defaults deny analytics and advertising storage, so
 * no analytics cookies are stored; Google receives only cookieless,
 * aggregate pings. There are no advertising features.
 */
let initialised = false;

export function initAnalytics() {
  if (initialised || !/^G-[A-Z0-9]+$/i.test(GA4_MEASUREMENT_ID)) return;
  initialised = true;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  // Page views are sent by trackPageView on every route change,
  // including the first, so the automatic one is switched off.
  gtag('config', GA4_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function trackPageView(pathname) {
  if (!initialised || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pathname,
    page_location: window.location.href,
    page_title: document.title,
  });
}
