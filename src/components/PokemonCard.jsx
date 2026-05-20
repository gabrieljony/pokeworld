import React, { memo } from 'react'
import { typeColor, getCardBg, formatId } from '../utils/constants'
import styles from './PokemonCard.module.css'

const PokemonCard = memo(function PokemonCard({ pokemon, isFav, onFav, onClick }) {
  const bg = getCardBg(pokemon.types)

  return (
    <article
      className={styles.card}
      role="listitem"
      tabIndex={0}
      aria-label={`${pokemon.name}, número ${pokemon.id}`}
      onClick={() => onClick(pokemon.id)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick(pokemon.id)}
    >
      <div className={styles.cardBg} style={{ background: bg }}>
        <span className={styles.num}>{formatId(pokemon.id)}</span>
        <button
          className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
          onClick={(e) => { e.stopPropagation(); onFav(pokemon.id) }}
          aria-label={`${isFav ? 'Remover dos' : 'Adicionar aos'} favoritos`}
          aria-pressed={isFav}
        >
          {isFav ? '⭐' : '☆'}
        </button>
        <img
          className={styles.img}
          src={pokemon.sprite}
          alt={pokemon.name}
          loading="lazy"
          width={110}
          height={110}
        />
      </div>
      <div className={styles.body}>
        <h2 className={styles.name}>{pokemon.name}</h2>
        <div className={styles.types}>
          {pokemon.types.map((t) => (
            <span
              key={t}
              className={styles.typeBadge}
              style={{ background: typeColor(t) }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{pokemon.stats.hp}</span>
            <span className={styles.statLbl}>HP</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{pokemon.stats.attack}</span>
            <span className={styles.statLbl}>ATK</span>
          </div>
        </div>
      </div>
    </article>
  )
})

export default PokemonCard
