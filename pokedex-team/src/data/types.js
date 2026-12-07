// Colours and the type effectiveness chart (Generation 6 onwards).
// The chart is kept locally so team strengths need no extra API calls.
export const TYPE_COLORS = {
  normal: '#A8A77A', fire: '#EE8130', water: '#6390F0', electric: '#F7D02C',
  grass: '#7AC74C', ice: '#96D9D6', fighting: '#C22E28', poison: '#A33EA1',
  ground: '#E2BF65', flying: '#A98FF3', psychic: '#F95587', bug: '#A6B91A',
  rock: '#B6A136', ghost: '#735797', dragon: '#6F35FC', dark: '#705746',
  steel: '#B7B7CE', fairy: '#D685AD',
}

export const ALL_TYPES = Object.keys(TYPE_COLORS)

// attacking type -> defending types it hits for 2x, 0.5x and 0x
const CHART = {
  normal: { double: [], half: ['rock', 'steel'], zero: ['ghost'] },
  fire: { double: ['grass', 'ice', 'bug', 'steel'], half: ['fire', 'water', 'rock', 'dragon'], zero: [] },
  water: { double: ['fire', 'ground', 'rock'], half: ['water', 'grass', 'dragon'], zero: [] },
  electric: { double: ['water', 'flying'], half: ['electric', 'grass', 'dragon'], zero: ['ground'] },
  grass: { double: ['water', 'ground', 'rock'], half: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon', 'steel'], zero: [] },
  ice: { double: ['grass', 'ground', 'flying', 'dragon'], half: ['fire', 'water', 'ice', 'steel'], zero: [] },
  fighting: { double: ['normal', 'ice', 'rock', 'dark', 'steel'], half: ['poison', 'flying', 'psychic', 'bug', 'fairy'], zero: ['ghost'] },
  poison: { double: ['grass', 'fairy'], half: ['poison', 'ground', 'rock', 'ghost'], zero: ['steel'] },
  ground: { double: ['fire', 'electric', 'poison', 'rock', 'steel'], half: ['grass', 'bug'], zero: ['flying'] },
  flying: { double: ['grass', 'fighting', 'bug'], half: ['electric', 'rock', 'steel'], zero: [] },
  psychic: { double: ['fighting', 'poison'], half: ['psychic', 'steel'], zero: ['dark'] },
  bug: { double: ['grass', 'psychic', 'dark'], half: ['fire', 'fighting', 'poison', 'flying', 'ghost', 'steel', 'fairy'], zero: [] },
  rock: { double: ['fire', 'ice', 'flying', 'bug'], half: ['fighting', 'ground', 'steel'], zero: [] },
  ghost: { double: ['psychic', 'ghost'], half: ['dark'], zero: ['normal'] },
  dragon: { double: ['dragon'], half: ['steel'], zero: ['fairy'] },
  dark: { double: ['psychic', 'ghost'], half: ['fighting', 'dark', 'fairy'], zero: [] },
  steel: { double: ['ice', 'rock', 'fairy'], half: ['fire', 'water', 'electric', 'steel'], zero: [] },
  fairy: { double: ['fighting', 'dragon', 'dark'], half: ['fire', 'poison', 'steel'], zero: [] },
}

function single(attack, defend) {
  const row = CHART[attack]
  if (!row) return 1
  if (row.zero.includes(defend)) return 0
  if (row.double.includes(defend)) return 2
  if (row.half.includes(defend)) return 0.5
  return 1
}

// How much damage an attack of one type does to a Pokémon with these types.
export function effectiveness(attackType, defendTypes) {
  return defendTypes.reduce((total, t) => total * single(attackType, t), 1)
}

// { weak: [{type, x}], resist: [...], immune: [...] } for one Pokémon.
export function matchups(defendTypes) {
  const result = { weak: [], resist: [], immune: [] }
  ALL_TYPES.forEach((attack) => {
    const x = effectiveness(attack, defendTypes)
    if (x === 0) result.immune.push({ type: attack, x })
    else if (x > 1) result.weak.push({ type: attack, x })
    else if (x < 1) result.resist.push({ type: attack, x })
  })
  return result
}

// Types that at least one of the given attacking types hits for 2x.
export function coverage(attackTypes) {
  return ALL_TYPES.filter((defend) => attackTypes.some((a) => single(a, defend) > 1))
}
