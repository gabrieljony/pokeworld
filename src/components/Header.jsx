import React from 'react'
import styles from './Header.module.css'

const GENS = ['all', '1', '2', '3', '4']
const GEN_LABELS = { all: 'Todos', 1: 'Gen I', 2: 'Gen II', 3: 'Gen III', 4: 'Gen IV' }

export default function Header({ search, onSearch, genFilter, onGenFilter }) {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.inner}>
        <a className={styles.logo} href="/" aria-label="PokéWorld Home">
          <div className={styles.ball} aria-hidden="true" />
          <span className={styles.logoText}>Poké<span>World</span></span>
        </a>

        <div className={styles.searchBar} role="search">
          <span className={styles.searchIcon} aria-hidden="true">🔍</span>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Buscar Pokémon..."
            aria-label="Buscar Pokémon"
            autoComplete="off"
          />
        </div>

        <nav className={styles.genTabs} aria-label="Filtrar por geração">
          {GENS.map((g) => (
            <button
              key={g}
              className={`${styles.genTab} ${genFilter === g ? styles.active : ''}`}
              onClick={() => onGenFilter(g)}
              aria-pressed={genFilter === g}
            >
              {GEN_LABELS[g]}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
