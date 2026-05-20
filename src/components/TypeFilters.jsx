import React from 'react'
import { TYPES_LIST, typeColor } from '../utils/constants'
import styles from './TypeFilters.module.css'

export default function TypeFilters({ activeType, onTypeChange }) {
  return (
    <nav className={styles.nav} aria-label="Filtrar por tipo">
      <button
        className={`${styles.btn} ${activeType === 'all' ? styles.active : ''}`}
        style={{ background: '#1a1a2e' }}
        onClick={() => onTypeChange('all')}
        aria-pressed={activeType === 'all'}
      >
        Todos
      </button>
      {TYPES_LIST.map((t) => (
        <button
          key={t}
          className={`${styles.btn} ${activeType === t ? styles.active : ''}`}
          style={{ background: typeColor(t) }}
          onClick={() => onTypeChange(t)}
          aria-pressed={activeType === t}
        >
          {t}
        </button>
      ))}
    </nav>
  )
}
