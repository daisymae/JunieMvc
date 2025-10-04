// Central list of available beer styles for UI dropdowns
// Keep this aligned with backend accepted styles.
export const BEER_STYLES = [
  'ALE',
  'PALE ALE',
  'IPA',
  'STOUT',
  'LAGER',
  'PILSNER',
  'PORTER',
  'WHEAT',
  'SAISON',
] as const

export type BeerStyle = typeof BEER_STYLES[number]
