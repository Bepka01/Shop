import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

import type { CartProduct } from '@/types'

interface Props {
  items: CartProduct[]
  addItem: (productId: number, quantity?: number) => void
  setQuantity: (productId: number, quantity: number) => void
  removeItem: (productId: number) => void
  clearCart: () => void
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
)
