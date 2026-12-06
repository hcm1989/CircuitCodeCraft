export function publicSrc(path) {
  const base = process.env.PUBLIC_URL || '';
  if (!path || !base || /^https?:/i.test(path) || path.startsWith(base)) {
    return path;
  }
  return `${base}${path}`;
}
