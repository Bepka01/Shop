import { create } from 'zustand'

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

export const useCartStore = create<Props>((set) => ({
  items: [],

  addItem: (productId, quantity = 1) => {
    if (!isValidProductId(productId) || !isValidQuantity(quantity)) return

    set((state) => {
      const existing = state.items.find((item) => item.productId === productId)
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          ),
        }
      }
      return { items: [...state.items, { productId, quantity }] }
    })
  },

  setQuantity: (productId, quantity) => {
    if (!isValidProductId(productId) || !isValidQuantity(quantity)) return

    set((state) => ({
      items: state.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    }))
  },

  removeItem: (productId) => {
    if (!isValidProductId(productId)) return

    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    }))
  },

  clearCart: () => set({ items: [] }),
}))
