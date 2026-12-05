export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path) return base ? `${base}/` : '/';
  if (path === '/') return base ? `${base}/` : '/';
  if (!path.startsWith('/')) path = `/${path}`;
  return base ? `${base}${path}` : path;
}
