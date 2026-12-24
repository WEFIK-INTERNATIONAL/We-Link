/** Keeps a copy of the page, for places without a signal. See public/sw.js. */

const keep = async () => {
  await navigator.serviceWorker.register('/sw.js');
  await import('~/lib/qr'); // Codes for several links must work there too.
  const files = performance
    .getEntriesByType('resource')
    .map(({ name }) => name)
    .filter((name) => name.startsWith(location.origin));
  const wanted = ['/', ...files].map((file) => new URL(file, location.origin).href);
  const saved = await caches.open('page');
  await saved.addAll(wanted);
  // What an older version left behind.
  for (const { url } of await saved.keys()) if (!wanted.includes(url)) await saved.delete(url);
};

const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

if ('serviceWorker' in navigator && 'caches' in window && !saving) {
  // Last of all, and never worth an error: the page works without it.
  addEventListener('load', () => setTimeout(() => keep().catch(() => {}), 3000));
}
