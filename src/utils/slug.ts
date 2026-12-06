export function slugify(value: string): string {
  if (/[\u3400-\u9fff]/.test(value)) return value;
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
