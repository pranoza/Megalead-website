export function getSiteUrl(): string {
  const candidates = [process.env.APP_URL, process.env.COOLIFY_URL];
  for (const raw of candidates) {
    if (raw && /^https?:\/\//.test(raw)) {
      return raw.replace(/\/+$/, '');
    }
  }
  return 'https://megalead.ir';
}
