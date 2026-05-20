import React, { useEffect, useCallback } from 'react'
import { typeColor, getCardBg, formatId, STAT_COLORS, STAT_LABELS } from '../utils/constants'
import styles from './PokemonModal.module.css'

const STAT_KEYS = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed']

export default function PokemonModal({ pokemon, onClose, onPrev, onPrevDisabled, onNext, onNextDisabled }) {
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowRight' && !onNextDisabled) onNext()
    if (e.key === 'ArrowLeft' && !onPrevDisabled) onPrev()
  }, [onClose, onNext, onPrev, onNextDisabled, onPrevDisabled])

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  if (!pokemon) return null
  const bg = getCardBg(pokemon.types)

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-name"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.modal}>
        <div className={styles.header} style={{ background: bg }}>
          <span className={styles.num}>{formatId(pokemon.id)}</span>
          <button className={styles.close} onClick={onClose} aria-label="Fechar modal">✕</button>
          <img
            className={styles.img}
            src={pokemon.sprite}
            alt={pokemon.name}
            loading="lazy"
            width={160}
            height={160}
          />
        </div>

        <div className={styles.body}>
          <h2 className={styles.name} id="modal-name">{pokemon.name}</h2>

          <div className={styles.types}>
            {pokemon.types.map((t) => (
              <span key={t} className={styles.typeBadge} style={{ background: typeColor(t) }}>{t}</span>
            ))}
          </div>

          <section className={styles.section} aria-label="Informações básicas">
            <h3 className={styles.sectionTitle}>Informações</h3>
            <div className={styles.infoGrid}>
              <div className={styles.infoChip}><span className={styles.lbl}>Altura</span><span className={styles.val}>{pokemon.height}m</span></div>
              <div className={styles.infoChip}><span className={styles.lbl}>Peso</span><span className={styles.val}>{pokemon.weight}kg</span></div>
              <div className={styles.infoChip}><span className={styles.lbl}>Exp. Base</span><span className={styles.val}>{pokemon.baseExp}</span></div>
              <div className={styles.infoChip}><span className={styles.lbl}>Golpes</span><span className={styles.val}>{pokemon.moves}</span></div>
            </div>
          </section>

          <section className={styles.section} aria-label="Estatísticas base">
            <h3 className={styles.sectionTitle}>Estatísticas Base</h3>
            <div className={styles.statBars}>
              {STAT_KEYS.map((k) => {
                const v = pokemon.stats[k]
                const pct = Math.round((v / 255) * 100)
                return (
                  <div key={k} className={styles.statRow}>
                    <span className={styles.statName}>{STAT_LABELS[k]}</span>
                    <span className={styles.statNum}>{v}</span>
                    <div className={styles.barWrap} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={255} aria-label={STAT_LABELS[k]}>
                      <div className={styles.bar} style={{ width: `${pct}%`, background: STAT_COLORS[k] || '#aaa' }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          <section className={styles.section} aria-label="Habilidades">
            <h3 className={styles.sectionTitle}>Habilidades</h3>
            <div className={styles.abilities}>
              {pokemon.abilities.map((a) => (
                <span key={a} className={styles.ability}>{a.replace(/-/g, ' ')}</span>
              ))}
            </div>
          </section>

          <div className={styles.navBtns}>
            <button className={styles.navBtn} onClick={onPrev} disabled={onPrevDisabled}>← Anterior</button>
            <button className={styles.navBtn} onClick={onNext} disabled={onNextDisabled}>Próximo →</button>
          </div>
        </div>
      </div>
    </div>
  )
}
