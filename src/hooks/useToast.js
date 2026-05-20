import { useState, useCallback, useRef } from 'react'

export function useToast() {
  const [toast, setToast] = useState({ msg: '', visible: false })
  const timerRef = useRef(null)

  const show = useCallback((msg) => {
    clearTimeout(timerRef.current)
    setToast({ msg, visible: true })
    timerRef.current = setTimeout(() => setToast({ msg: '', visible: false }), 2500)
  }, [])

  return { toast, show }
}
