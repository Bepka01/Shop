import { useEffect, useRef } from 'react'
import { useDebounceValue } from 'usehooks-ts'

import { syncCart } from '@/services/cart/cartSyncService'
import { useCartStore } from '@/stores'

export const useCartSync = () => {
  const items = useCartStore((state) => state.items)
  const [debouncedItems] = useDebounceValue(items, 500)
  const initialItemsRef = useRef(items)

  useEffect(() => {
    if (debouncedItems === initialItemsRef.current) {
      return
    }

    syncCart(debouncedItems)
  }, [debouncedItems])
}
