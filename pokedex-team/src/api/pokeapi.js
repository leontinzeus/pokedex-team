// All PokéAPI calls go through this file.
// Each URL is requested at most once per page load: the first call stores the
// promise in a Map, and later calls for the same URL get the cached result.
const BASE_URL = 'https://pokeapi.co/api/v2'
const SPRITE_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

const cache = new Map()

export function getJSON(pathOrUrl) {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : `${BASE_URL}${pathOrUrl}`
  if (!cache.has(url)) {
    const request = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`PokéAPI answered ${response.status} for ${url}`)
        return response.json()
      })
      .catch((error) => {
        cache.delete(url) // let the user retry after a network error
        throw error
      })
    cache.set(url, request)
  }
  return cache.get(url)
}

// "https://pokeapi.co/api/v2/pokemon/25/" -> 25
export const idFromUrl = (url) => Number(url.split('/').filter(Boolean).pop())

export const artworkUrl = (id, shiny = false) =>
  `${SPRITE_BASE}/other/official-artwork/${shiny ? 'shiny/' : ''}${id}.png`
export const spriteUrl = (id) => `${SPRITE_BASE}/${id}.png`

// One small request returns the name and id of every Pokémon (about 1,300),
// so search works across all of them without loading any details.
export async function getAllPokemon() {
  const data = await getJSON('/pokemon?limit=100000&offset=0')
  return data.results.map((entry) => ({ name: entry.name, id: idFromUrl(entry.url) }))
}

// Trim a full /pokemon response down to what the app shows and stores.
export function toPokemonSummary(p) {
  const stats = {}
  p.stats.forEach((s) => {
    stats[s.stat.name] = s.base_stat
  })
  return {
    id: p.id,
    name: p.name,
    types: p.types.map((t) => t.type.name),
    stats,
    abilities: p.abilities.map((a) => ({ name: a.ability.name, hidden: a.is_hidden })),
    height: p.height,
    weight: p.weight,
    speciesUrl: p.species.url,
    sprite: p.sprites.front_default || spriteUrl(p.id),
    artwork: p.sprites.other?.['official-artwork']?.front_default || p.sprites.front_default,
    artworkShiny: p.sprites.other?.['official-artwork']?.front_shiny || p.sprites.front_shiny,
    sprites: {
      front: p.sprites.front_default,
      back: p.sprites.back_default,
      shiny: p.sprites.front_shiny,
      backShiny: p.sprites.back_shiny,
    },
  }
}

export async function getPokemon(nameOrId) {
  return toPokemonSummary(await getJSON(`/pokemon/${String(nameOrId).toLowerCase()}`))
}

export const getSpecies = (url) => getJSON(url)
export const getEvolutionChain = (url) => getJSON(url)

// Names of every Pokémon that has the given type (used by the type filter).
export async function getNamesByType(type) {
  const data = await getJSON(`/type/${type}`)
  return new Set(data.pokemon.map((entry) => entry.pokemon.name))
}
