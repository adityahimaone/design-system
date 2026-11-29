/**
 * Per-case Google Fonts allowlist — each route loads only its own brand faces,
 * never a global kitchen-sink bundle.
 */
export const CASE_GOOGLE_FONTS: Record<string, readonly string[]> = {
  arete: ['Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900', 'Instrument+Sans:wght@400..700', 'IBM+Plex+Mono:wght@400;500'],
  bluewater: ['Archivo:wght@400;600;700', 'IBM+Plex+Sans:wght@400;500;600'],
  causeway: ['Archivo:wght@400;600;700', 'IBM+Plex+Mono:wght@400;500'],
  clearing: [],
  cove: ['Sora:wght@400;600;700', 'JetBrains+Mono:wght@400;500'],
  daybook: ['IBM+Plex+Sans:wght@300;400;500;600', 'DM+Mono:wght@400;500'],
  gloaming: ['Gloock', 'Hanken+Grotesk:wght@400;500;600', 'Martian+Mono:wght@400;500'],
  hachure: [],
  halation: ['Syne:wght@400;600;700;800', 'Schibsted+Grotesk:wght@400..700'],
  huginn: ['Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900'],
  jakarta: ['Plus+Jakarta+Sans:wght@400..800'],
  kanon: ['Instrument+Serif:ital@0;1', 'Inter+Tight:wght@400;500;600'],
  ledger: [],
  manifest: ['Archivo:wght@400;600;700', 'Instrument+Sans:wght@400..700', 'DM+Mono:wght@400;500'],
  meniscus: ['Bricolage+Grotesque:opsz,wght@12..96,400..800', 'Schibsted+Grotesk:wght@400..700'],
  mullion: ['Sora:wght@400;600;700', 'Schibsted+Grotesk:wght@400..700'],
  porphyry: ['Cinzel:wght@400;600;700', 'Jost:wght@400;500;600', 'Pinyon+Script'],
  quieta: ['Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700', 'Schibsted+Grotesk:wght@400..700', 'DM+Mono:wght@400;500'],
  riso: ['Space+Grotesk:wght@400;500;700'],
  serenica: ['Instrument+Serif:ital@0;1', 'Inter+Tight:wght@400;500;600'],
  setout: ['Space+Grotesk:wght@400;500;700', 'Archivo:wght@400;600;700', 'IBM+Plex+Mono:wght@400;500'],
  strand: ['Instrument+Sans:wght@400..700'],
  sunnyside: ['Syne:wght@400;600;700;800'],
  tavola: ['Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700', 'Plus+Jakarta+Sans:wght@400..700', 'JetBrains+Mono:wght@400;500'],
  vesper: ['Fraunces:ital,opsz,wght@0,9..144,400..700', 'Archivo:wght@400;600', 'DM+Mono:wght@400;500'],
  vitrine: ['Space+Grotesk:wght@400;500;700'],
  'wildflower-wind': ['Instrument+Serif:ital@0;1', 'Instrument+Sans:wght@400..700', 'IBM+Plex+Mono:wght@400;500'],
  cairn: ['Cormorant+Garamond:wght@400;500;600;700', 'IBM+Plex+Sans:wght@400;500;600;700', 'IBM+Plex+Mono:wght@400;500;600;700'],
  reachable: ['Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..600', 'DM+Sans:wght@400;500;600;700', 'JetBrains+Mono:wght@400;500;600;700'],
}

export function googleFontsHrefForPath(pathname: string, explicitSlug?: string): string | null {
  const seg = explicitSlug || pathname.replace(/^\/+|\/+$/g, '').split('/').pop() || 'kanon'
  const list = CASE_GOOGLE_FONTS[seg] ?? CASE_GOOGLE_FONTS.kanon
  if (!list.length) return null
  return `https://fonts.googleapis.com/css2?${list.map((f) => `family=${f}`).join('&')}&display=swap`
}
