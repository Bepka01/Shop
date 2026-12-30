import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

import type { CartProduct } from '@/types'

interface Props {
  items: CartProduct[]
  addItem: (productId: number, quantity?: number) => void
  setQuantity: (productId: number, quantity: number) => void
  removeItem: (productId: number) => void
  clearCart: () => void
}

const normalizeItems = (value: unknown): CartProduct[] => {
  if (!Array.isArray(value)) return []

  const seen = new Set<number>()
  const items: CartProduct[] = []

  for (const item of value) {
    if (typeof item !== 'object' || item === null) continue

    const { productId, quantity } = item as Record<string, unknown>
    if (
      typeof productId !== 'number' ||
      typeof quantity !== 'number' ||
      !isValidProductId(productId) ||
      !isValidQuantity(quantity) ||
      seen.has(productId)
    ) {
      continue
    }

    seen.add(productId)
    items.push({ productId, quantity })
  }

  return items
}

const isValidProductId = (value: number): boolean =>
  Number.isInteger(value) && value > 0

const isValidQuantity = (value: number): boolean =>
  Number.isInteger(value) && value > 0

export const selectTotalQuantity = (state: Props): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectItemQuantity =
  (productId: number) =>
  (state: Props): number =>
    state.items.find((item) => item.productId === productId)?.quantity ?? 0

export const useCartStore = create<Props>()(
  persist(
    immer((set) => ({
      items: [],

      addItem: (productId, quantity = 1) => {
        if (!isValidProductId(productId) || !isValidQuantity(quantity)) return

        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === productId,
          )
          if (existing) {
            existing.quantity += quantity
          } else {
            state.items.push({ productId, quantity })
          }
        })
      },

      setQuantity: (productId, quantity) => {
        if (!isValidProductId(productId) || !isValidQuantity(quantity)) return

        set((state) => {
          const item = state.items.find((item) => item.productId === productId)
          if (item) item.quantity = quantity
        })
      },

      removeItem: (productId) => {
        if (!isValidProductId(productId)) return

        set((state) => {
          const index = state.items.findIndex(
            (item) => item.productId === productId,
          )
          if (index !== -1) state.items.splice(index, 1)
        })
      },

      clearCart: () =>
        set((state) => {
          state.items = []
        }),
    })),
    {
      name: 'cart-store',
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => ({
        ...current,
        items: normalizeItems(
          typeof persisted === 'object' &&
            persisted !== null &&
            'items' in persisted
            ? persisted.items
            : undefined,
        ),
      }),
    },
  ),
)
