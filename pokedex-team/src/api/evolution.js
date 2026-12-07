import { getEvolutionChain, getSpecies, idFromUrl } from './pokeapi'

// Short label for how an evolution happens, e.g. "Lv. 16" or "Use Fire Stone".
export function describeEvolution(details = []) {
  const d = details[0]
  if (!d) return ''
  const parts = []
  if (d.min_level) parts.push(`Lv. ${d.min_level}`)
  if (d.item) parts.push(`Use ${d.item.name.replace(/-/g, ' ')}`)
  if (d.held_item) parts.push(`Hold ${d.held_item.name.replace(/-/g, ' ')}`)
  if (d.min_happiness) parts.push('High friendship')
  if (d.known_move) parts.push(`Knows ${d.known_move.name.replace(/-/g, ' ')}`)
  if (d.time_of_day) parts.push(`at ${d.time_of_day}`)
  if (d.trigger?.name === 'trade') parts.push('Trade')
  if (parts.length === 0 && d.trigger) parts.push(d.trigger.name.replace(/-/g, ' '))
  return parts.join(', ')
}

// Turns the nested chain into stages: [[bulbasaur], [ivysaur], [venusaur]].
// A stage can hold several Pokémon when the chain branches (Eevee).
export function chainToStages(chain) {
  const stages = []
  function walk(node, depth) {
    stages[depth] = stages[depth] || []
    stages[depth].push({
      name: node.species.name,
      id: idFromUrl(node.species.url),
      how: describeEvolution(node.evolution_details),
    })
    node.evolves_to.forEach((child) => walk(child, depth + 1))
  }
  walk(chain, 0)
  return stages
}

function findNode(node, speciesName) {
  if (node.species.name === speciesName) return node
  for (const child of node.evolves_to) {
    const found = findNode(child, speciesName)
    if (found) return found
  }
  return null
}

// Loads species + chain for a Pokémon and returns the stages plus the
// species it can evolve into next.
export async function getEvolutionInfo(speciesUrl) {
  const species = await getSpecies(speciesUrl)
  const chainData = await getEvolutionChain(species.evolution_chain.url)
  const node = findNode(chainData.chain, species.name)
  const next = (node?.evolves_to || []).map((child) => ({
    name: child.species.name,
    id: idFromUrl(child.species.url),
    how: describeEvolution(child.evolution_details),
  }))
  return { species, stages: chainToStages(chainData.chain), next }
}
