// True when the site is served from the admin subdomain (admin.*).
export const isAdminHost =
  typeof window !== 'undefined' && /^admin\./i.test(window.location.hostname);

// Link back to the public site. On the admin subdomain this points at the main
// domain (admin.example.com -> example.com); otherwise it's the local root.
export const liveSiteHref =
  isAdminHost && typeof window !== 'undefined'
    ? `${window.location.protocol}//${window.location.hostname.replace(/^admin\./i, '')}`
    : '/';
