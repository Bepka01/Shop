import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { CatalogBanner } from '@/components/CatalogBanner'
import { CatalogSort } from '@/components/CatalogSort'
import { Products } from '@/components/Products'
import { Categories } from '@/components/Сategories'

import style from './styles.module.scss'

const Catalog: FC = () => {
  const { t } = useTranslation()

  return (
    <div className={style.page}>
      <CatalogBanner />
      <h2 className={style.title}>{t('catalog.title')}</h2>

      <div className={style.toolbar}>
        <Categories />
        <CatalogSort />
      </div>

      <Products />
    </div>
  )
}

export default Catalog
