/** Prefix an internal path with the site's base path. External links pass through. */
export function url(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}

export function monthYear(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d + (d.length === 7 ? '-01' : '')) : d;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
