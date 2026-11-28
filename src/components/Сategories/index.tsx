import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getCategories } from '@/api/products.ts'
import { useFetch } from '@/hooks/useFetch'

import { ListRenderer } from '../ListRender/index.tsx'
import { RequestStatus } from '../RequestStatus/index.tsx'
import style from './style.module.scss'

export const Categories: FC = () => {
  const { t } = useTranslation()
  const {
    data: categories,
    error,
    loading,
    refetch,
  } = useFetch<string[]>(getCategories)

  return (
    <>
      <RequestStatus error={error} loading={loading} onRetry={refetch} />
      {!loading && !error && (
        <ListRenderer data={categories} emptyText={t('common.empty')}>
          {(items) => (
            <div className={style.categoriesList}>
              {items.map((category) => (
                <p className={style.category} key={category}>
                  {t(`categories.${category}`)}
                </p>
              ))}
            </div>
          )}
        </ListRenderer>
      )}
    </>
  )
}
