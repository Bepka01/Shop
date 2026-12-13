import type { Product } from '@/types'

export type ProductCardItem = Pick<
  Product,
  'id' | 'image' | 'title' | 'price' | 'rating'
>
