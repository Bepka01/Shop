import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getCategories } from '@/api'
import { useFetch } from '@/hooks/useFetch'

import { RequestBoundary } from '../RequestBoundary'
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
    <RequestBoundary
      loading={loading}
      error={error}
      onRetry={refetch}
      data={categories}
      emptyText={t('common.empty')}
    >
      {(items) => (
        <div className={style.categoriesList}>
          {items.map((category) => (
            <span className={style.category} key={category}>
              {t(`categories.${category}`, { defaultValue: category })}
            </span>
          ))}
        </div>
      )}
    </RequestBoundary>
  )
}
