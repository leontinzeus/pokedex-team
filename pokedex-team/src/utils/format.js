// "charizard-mega-x" -> "Charizard Mega X"
export const formatName = (name = '') =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

export const formatId = (id) => `#${String(id).padStart(4, '0')}`

export const STAT_KEYS = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed']

export const STAT_LABELS = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

export const baseStatTotal = (stats) => STAT_KEYS.reduce((sum, key) => sum + (stats[key] || 0), 0)

// The real game formula for a stat at a given level, assuming perfect IVs (31),
// no training (EVs 0) and a neutral nature.
export function statAtLevel(key, base, level) {
  const core = Math.floor(((2 * base + 31) * level) / 100)
  return key === 'hp' ? core + level + 10 : core + 5
}
