import { useState, useEffect, useCallback, useRef } from 'react'

async function fetchPokemon(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
  if (!res.ok) throw new Error(`Failed to fetch pokemon ${id}`)
  const d = await res.json()
  return {
    id: d.id,
    name: d.name,
    sprite: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
    types: d.types.map((t) => t.type.name),
    stats: {
      hp: d.stats[0].base_stat,
      attack: d.stats[1].base_stat,
      defense: d.stats[2].base_stat,
      'special-attack': d.stats[3].base_stat,
      'special-defense': d.stats[4].base_stat,
      speed: d.stats[5].base_stat,
    },
    height: d.height / 10,
    weight: d.weight / 10,
    abilities: d.abilities.map((a) => a.ability.name),
    baseExp: d.base_experience || 0,
    moves: d.moves.length,
  }
}

export function usePokeAPI(total = 300, chunkSize = 30) {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const abortRef = useRef(false)

  const load = useCallback(async () => {
    abortRef.current = false
    setLoading(true)
    const ids = Array.from({ length: total }, (_, i) => i + 1)
    const chunks = []
    for (let i = 0; i < ids.length; i += chunkSize) chunks.push(ids.slice(i, i + chunkSize))

    let all = []
    for (const chunk of chunks) {
      if (abortRef.current) break
      const results = await Promise.allSettled(chunk.map(fetchPokemon))
      const valid = results.filter((r) => r.status === 'fulfilled').map((r) => r.value)
      all = [...all, ...valid].sort((a, b) => a.id - b.id)
      setPokemon([...all])
      setProgress(Math.round((all.length / total) * 100))
    }
    setLoading(false)
  }, [total, chunkSize])

  useEffect(() => {
    load()
    return () => { abortRef.current = true }
  }, [load])

  return { pokemon, loading, progress }
}
