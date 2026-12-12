import { type FC, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import { getProductsByCategory } from '@/api'
import { useFetch } from '@/hooks/useFetch'

import { ProductList } from '../ProductList'
import { RequestBoundary } from '../RequestBoundary'

interface Props {
  category: string
}

export const ProductByCategory: FC<Props> = ({ category }) => {
  const fetchByCategory = useCallback(
    () => getProductsByCategory(category),
    [category],
  )

  const { t } = useTranslation()

  const { data: products, error, loading, refetch } = useFetch(fetchByCategory)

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
