import { type FC, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { CatalogBanner } from '@/components/CatalogBanner'
import { CatalogSort } from '@/components/CatalogSort'
import { Products } from '@/components/Products'
import { Categories, type SelectedCategory } from '@/components/Сategories'

import style from './styles.module.scss'

const Catalog: FC = () => {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory>(null)

  return (
    <div className={style.page}>
      <CatalogBanner />
      <h2 className={style.title}>{t('catalog.title')}</h2>

      <div className={style.toolbar}>
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <CatalogSort />
      </div>

      <section id="catalog-products">
        <Products selectedCategory={selectedCategory} />
      </section>
    </div>
  )
}

export default Catalog
