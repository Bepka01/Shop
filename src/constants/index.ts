export const API_URLS = {
  products: '/products',
  categories: '/products/categories',
  productByCategory: (category: string) =>
    `/products/category/${encodeURIComponent(category)}`,
  productDetails: (id: number) => `/products/${id}`,
} as const

export const SORT_ORDER = {
  default: 'default',
  priceAsc: 'price-asc',
  priceDesc: 'price-desc',
} as const

export type SortOrder = (typeof SORT_ORDER)[keyof typeof SORT_ORDER]
