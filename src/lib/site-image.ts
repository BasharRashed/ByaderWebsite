export function siteImageUrl(source: string) {
  return import.meta.env.DEV
    ? source
    : `/.netlify/images?url=${encodeURIComponent(source)}&w=1200&q=85`;
}
