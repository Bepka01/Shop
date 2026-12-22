import { type FC, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import { getProducts, getProductsByCategory } from '@/api'
import { SORT_ORDER, type SortOrder } from '@/constants'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { ProductList } from '../ProductList'
import { RequestBoundary } from '../RequestBoundary'
import { EmptyState } from '../ui/EmptyState'
import style from './style.module.scss'

interface Props {
  selectedCategory?: string | null
  debouncedSearchQuery?: string
  sortOrder?: SortOrder
  onResetFilters?: () => void
}

export const Products: FC<Props> = ({
  selectedCategory = null,
  debouncedSearchQuery = '',
  sortOrder = SORT_ORDER.default,
  onResetFilters,
}) => {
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
      {(items) => {
        const normalizedQuery = debouncedSearchQuery.trim().toLowerCase()

        const filteredItems = normalizedQuery
          ? items.filter((product) =>
              product.title.toLowerCase().includes(normalizedQuery),
            )
          : items

        const sortedItems =
          sortOrder === SORT_ORDER.priceAsc
            ? [...filteredItems].sort((a, b) => a.price - b.price)
            : sortOrder === SORT_ORDER.priceDesc
              ? [...filteredItems].sort((a, b) => b.price - a.price)
              : filteredItems

        if (sortedItems.length === 0) {
          const hasActiveFilters =
            normalizedQuery !== '' ||
            selectedCategory !== null ||
            sortOrder !== SORT_ORDER.default

          return (
            <div className={style.empty}>
              <EmptyState
                title={t(
                  hasActiveFilters ? 'catalog.noResults' : 'catalog.empty',
                )}
              />
              {hasActiveFilters && onResetFilters && (
                <button
                  type="button"
                  className={style.resetButton}
                  onClick={onResetFilters}
                >
                  {t('catalog.resetFilters')}
                </button>
              )}
            </div>
          )
        }

        return <ProductList items={sortedItems} />
      }}
    </RequestBoundary>
  )
}
