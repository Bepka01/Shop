import { type FC, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { useDebounceValue } from 'usehooks-ts'

import { CatalogBanner } from '@/components/CatalogBanner'
import { CatalogSort } from '@/components/CatalogSort'
import { Products } from '@/components/Products'
import { Categories, type SelectedCategory } from '@/components/Сategories'
import { SORT_ORDER, type SortOrder } from '@/constants'

import style from './styles.module.scss'

const Catalog: FC = () => {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedCategory = searchParams.get('category')
  const [sortOrder, setSortOrder] = useState<SortOrder>(SORT_ORDER.default)

  const q = searchParams.get('name') ?? ''
  const [debounced] = useDebounceValue(q, 300)

  const hasActiveFilters =
    q.trim() !== '' ||
    selectedCategory !== null ||
    sortOrder !== SORT_ORDER.default

  const handleSelectCategory = (category: SelectedCategory) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (category) {
          next.set('category', category)
        } else {
          next.delete('category')
        }
        return next
      },
      { replace: true },
    )
  }

  const handleResetFilters = () => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('name')
        next.delete('category')
        return next
      },
      { replace: true },
    )
    setSortOrder(SORT_ORDER.default)
  }

  return (
    <div className={style.page}>
      <CatalogBanner />
      <h2 className={style.title}>{t('catalog.title')}</h2>

      <div className={style.toolbar}>
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        <div className={style.actions}>
          <CatalogSort value={sortOrder} onChange={setSortOrder} />
          {hasActiveFilters && (
            <button
              type="button"
              className={style.resetButton}
              onClick={handleResetFilters}
            >
              {t('catalog.resetFilters')}
            </button>
          )}
        </div>
      </div>

      <section id="catalog-products">
        <Products
          debouncedSearchQuery={debounced}
          selectedCategory={selectedCategory}
          sortOrder={sortOrder}
          onResetFilters={handleResetFilters}
        />
      </section>
    </div>
  )
}

export default Catalog
