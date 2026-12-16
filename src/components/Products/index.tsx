import { type FC, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import { getProducts, getProductsByCategory } from '@/api'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { ProductList } from '../ProductList'
import { RequestBoundary } from '../RequestBoundary'

interface Props {
  selectedCategory?: string | null
}

export const Products: FC<Props> = ({ selectedCategory = null }) => {
  const fetchProducts = useCallback(
    () =>
      selectedCategory
        ? getProductsByCategory(selectedCategory)
        : getProducts(),
    [selectedCategory],
  )

  const {
    data: products,
    loading,
    error,
    refetch,
  } = useFetch<Product[]>(fetchProducts)

  const { t } = useTranslation()

  return (
    <RequestBoundary
      loading={loading}
      error={error}
      onRetry={refetch}
      data={products}
      emptyText={t('catalog.empty')}
    >
      {(items) => <ProductList items={items} />}
    </RequestBoundary>
  )
}
