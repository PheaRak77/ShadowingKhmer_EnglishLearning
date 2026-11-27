// Lazy on-demand loader for Google Identity Services OAuth 2.0 SDK.
// Avoids downloading ~90KB third-party JS on first page load for guests browsing lessons.

let gsiLoadPromise = null;

export function ensureGoogleGsiLoaded() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.google?.accounts?.oauth2) return Promise.resolve(true);

  if (gsiLoadPromise) return gsiLoadPromise;

  gsiLoadPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.google?.accounts?.oauth2)), {
        once: true,
      });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(Boolean(window.google?.accounts?.oauth2));
    script.onerror = () => {
      gsiLoadPromise = null;
      resolve(false);
    };
    document.head.appendChild(script);
  });

  return gsiLoadPromise;
}
