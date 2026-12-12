import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getProducts } from '@/api'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { ProductList } from '../ProductList'
import { RequestBoundary } from '../RequestBoundary'

export const Products: FC = () => {
  const {
    data: products,
    loading,
    error,
    refetch,
  } = useFetch<Product[]>(getProducts)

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
