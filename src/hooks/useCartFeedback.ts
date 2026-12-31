import { useCallback, useEffect, useRef, useState } from 'react'

import { useCartStore } from '@/stores'

export const useCartFeedback = (duration = 2000) => {
  const addItem = useCartStore((store) => store.addItem)
  const [isAdded, setIsAdded] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => {
      clearTimer()
    }
  }, [clearTimer])

  const addToCart = useCallback(
    (productId: number, quantity = 1) => {
      addItem(productId, quantity)
      setIsAdded(true)
      clearTimer()
      timerRef.current = setTimeout(() => {
        setIsAdded(false)
        timerRef.current = null
      }, duration)
    },
    [addItem, clearTimer, duration],
  )

  return { addToCart, isAdded }
}
