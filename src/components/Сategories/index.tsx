import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getCategories } from '@/api'
import { useFetch } from '@/hooks/useFetch'

import { RequestBoundary } from '../RequestBoundary'
import { Button } from '../ui/Button'
import style from './style.module.scss'

export type SelectedCategory = string | null

interface CategoriesProps {
  selectedCategory?: SelectedCategory
  onSelectCategory?: (category: SelectedCategory) => void
}

export const Categories: FC<CategoriesProps> = ({
  selectedCategory = null,
  onSelectCategory,
}) => {
  const { t } = useTranslation()
  const {
    data: categories,
    error,
    loading,
    refetch,
  } = useFetch<string[]>(getCategories)

  const handleSelect = (category: SelectedCategory) => {
    onSelectCategory?.(category)
  }

  return (
    <RequestBoundary
      loading={loading}
      error={error}
      onRetry={refetch}
      data={categories}
      emptyText={t('common.empty')}
    >
      {(items) => (
        <div
          className={style.categoriesList}
          role="group"
          aria-label={t('catalog.categories')}
        >
          <Button
            type="button"
            className={`${style.category} ${
              selectedCategory === null ? style.active : ''
            }`}
            aria-pressed={selectedCategory === null}
            onClick={() => handleSelect(null)}
          >
            {t('categories.all')}
          </Button>

          {items.map((category) => {
            const isActive = selectedCategory === category

            return (
              <Button
                type="button"
                className={`${style.category} ${isActive ? style.active : ''}`}
                aria-pressed={isActive}
                key={category}
                onClick={() => handleSelect(category)}
              >
                {t(`categories.${category}`, { defaultValue: category })}
              </Button>
            )
          })}
        </div>
      )}
    </RequestBoundary>
  )
}
