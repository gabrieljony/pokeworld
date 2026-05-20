import { useState, useCallback } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(new Set())

  const toggle = useCallback((id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const isFav = useCallback((id) => favorites.has(id), [favorites])

  return { favorites, toggle, isFav }
}
