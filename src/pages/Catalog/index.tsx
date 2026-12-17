import { type FC, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOutletContext } from 'react-router-dom'

import { CatalogBanner } from '@/components/CatalogBanner'
import { CatalogSort, type SortOrder } from '@/components/CatalogSort'
import type { AppOutletContext } from '@/components/Layout'
import { Products } from '@/components/Products'
import { Categories, type SelectedCategory } from '@/components/Сategories'
import { useDebounce } from '@/hooks/useDebounce'

import style from './styles.module.scss'

const Catalog: FC = () => {
  const { searchQuery, setSearchQuery } = useOutletContext<AppOutletContext>()
  const debouncedSearchQuery = useDebounce(searchQuery, 300)
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory>(null)
  const [sortOrder, setSortOrder] = useState<SortOrder>('default')

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== null ||
    sortOrder !== 'default'

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory(null)
    setSortOrder('default')
  }

  return (
    <div className={style.page}>
      <CatalogBanner />
      <h2 className={style.title}>{t('catalog.title')}</h2>

      <div className={style.toolbar}>
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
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
          debouncedSearchQuery={debouncedSearchQuery}
          selectedCategory={selectedCategory}
          sortOrder={sortOrder}
          onResetFilters={handleResetFilters}
        />
      </section>
    </div>
  )
}

export default Catalog
