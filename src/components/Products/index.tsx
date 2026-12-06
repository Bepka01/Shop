import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getProducts } from '@/api'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { ListRenderer } from '../ListRender'
import { ProductList } from '../ProductList'
import { RequestStatus } from '../RequestStatus'

export const Products: FC = () => {
  const {
    data: products,
    loading,
    error,
    refetch,
  } = useFetch<Product[]>(getProducts)

  const { t } = useTranslation()

  return (
    <>
      <RequestStatus error={error} loading={loading} onRetry={refetch} />

      {!loading && !error && (
        <ListRenderer data={products} emptyText={t('common.empty')}>
          {(items) => <ProductList items={items} />}
        </ListRenderer>
      )}
    </>
  )
}
