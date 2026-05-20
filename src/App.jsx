import React, { useState, useMemo, useCallback } from 'react'
import Header from './components/Header'
import TypeFilters from './components/TypeFilters'
import PokemonCard from './components/PokemonCard'
import PokemonModal from './components/PokemonModal'
import Toast from './components/Toast'
import { usePokeAPI } from './hooks/usePokeAPI'
import { useFavorites } from './hooks/useFavorites'
import { useToast } from './hooks/useToast'
import { GEN_RANGES } from './utils/constants'
import styles from './App.module.css'

const PER_PAGE = 40

export default function App() {
  const { pokemon, loading, progress } = usePokeAPI(300, 30)
  const { favorites, toggle: toggleFav, isFav } = useFavorites()
  const { toast, show: showToast } = useToast()

  const [search, setSearch] = useState('')
  const [genFilter, setGenFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortBy, setSortBy] = useState('id')
  const [page, setPage] = useState(0)
  const [modalId, setModalId] = useState(null)
  const [showFavsOnly, setShowFavsOnly] = useState(false)

  const filtered = useMemo(() => {
    let list = [...pokemon]
    if (genFilter !== 'all') {
      const [min, max] = GEN_RANGES[genFilter]
      list = list.filter((p) => p.id >= min && p.id <= max)
    }
    if (typeFilter !== 'all') list = list.filter((p) => p.types.includes(typeFilter))
    if (showFavsOnly) list = list.filter((p) => isFav(p.id))
    const q = search.toLowerCase().trim()
    if (q) list = list.filter((p) => p.name.includes(q) || String(p.id).includes(q))
    list.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'hp') return b.stats.hp - a.stats.hp
      if (sortBy === 'atk') return b.stats.attack - a.stats.attack
      return a.id - b.id
    })
    return list
  }, [pokemon, genFilter, typeFilter, showFavsOnly, search, sortBy, isFav])

  const visible = filtered.slice(0, (page + 1) * PER_PAGE)
  const modalPokemon = modalId ? pokemon.find((p) => p.id === modalId) : null
  const modalIdx = modalId ? filtered.findIndex((p) => p.id === modalId) : -1

  const handleFav = useCallback((id) => {
    const wasIn = isFav(id)
    toggleFav(id)
    showToast(wasIn ? 'Removido dos favoritos' : 'Adicionado aos favoritos! ⭐')
  }, [isFav, toggleFav, showToast])

  const handleSearch = useCallback((v) => { setSearch(v); setPage(0) }, [])
  const handleGen = useCallback((g) => { setGenFilter(g); setPage(0) }, [])
  const handleType = useCallback((t) => { setTypeFilter(t); setPage(0); setShowFavsOnly(false) }, [])

  return (
    <>
      <Header search={search} onSearch={handleSearch} genFilter={genFilter} onGenFilter={handleGen} />

      {favorites.size > 0 && (
        <div className={styles.favBar} role="status" aria-live="polite">
          <span>⭐ <strong>{favorites.size}</strong> favoritos capturados</span>
          <button
            className={styles.btnFavView}
            onClick={() => { setShowFavsOnly((v) => !v); setPage(0) }}
          >
            {showFavsOnly ? 'Ver Todos' : 'Ver Favoritos'}
          </button>
        </div>
      )}

      <section className={styles.hero} aria-label="Bem-vindo ao PokéWorld">
        <h1>Gotta Catch<br /><span>&#39;Em All</span></h1>
        <p>Explore todos os Pokémon do universo com dados completos da PokéAPI</p>
        {loading && (
          <div className={styles.progressWrap} aria-label={`Carregando: ${progress}%`}>
            <div className={styles.progressBar} style={{ width: `${progress}%` }} />
            <span>{progress}% carregado</span>
          </div>
        )}
      </section>

      <TypeFilters activeType={typeFilter} onTypeChange={handleType} />

      <main className={styles.main}>
        <div className={styles.statsBar}>
          <p>Exibindo <strong>{Math.min(visible.length, filtered.length)}</strong> de <strong>{filtered.length}</strong> Pokémon</p>
          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => { setSortBy(e.target.value); setPage(0) }}
            aria-label="Ordenar por"
          >
            <option value="id">Nº do Pokédex</option>
            <option value="name">Nome A–Z</option>
            <option value="hp">Maior HP</option>
            <option value="atk">Maior Ataque</option>
          </select>
        </div>

        {loading && pokemon.length === 0 ? (
          <div className={styles.grid} aria-busy="true" aria-label="Carregando Pokémon">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className={`${styles.skelCard} skeleton`} aria-hidden="true" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyEmoji} aria-hidden="true">🔍</div>
            <h2>Nenhum Pokémon encontrado</h2>
            <p>Tente outro nome ou tipo</p>
          </div>
        ) : (
          <div className={styles.grid} role="list" aria-label="Lista de Pokémon">
            {visible.map((p) => (
              <PokemonCard
                key={p.id}
                pokemon={p}
                isFav={isFav(p.id)}
                onFav={handleFav}
                onClick={setModalId}
              />
            ))}
          </div>
        )}

        {visible.length < filtered.length && (
          <div className={styles.loadMoreWrap}>
            <button
              className={styles.btnLoad}
              onClick={() => setPage((n) => n + 1)}
            >
              Carregar mais Pokémon ↓
            </button>
          </div>
        )}
      </main>

      {modalPokemon && (
        <PokemonModal
          pokemon={modalPokemon}
          onClose={() => setModalId(null)}
          onPrev={() => setModalId(filtered[modalIdx - 1]?.id)}
          onPrevDisabled={modalIdx <= 0}
          onNext={() => setModalId(filtered[modalIdx + 1]?.id)}
          onNextDisabled={modalIdx >= filtered.length - 1}
        />
      )}

      <Toast message={toast.msg} visible={toast.visible} />
    </>
  )
}
