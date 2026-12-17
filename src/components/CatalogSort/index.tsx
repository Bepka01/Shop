import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import style from './style.module.scss'

export const CatalogSort: FC = () => {
  const { t } = useTranslation()

  return (
    <button type="button" className={style.sortButton}>
      <span>{t('catalog.sort')}</span>
    </button>
  )
}
