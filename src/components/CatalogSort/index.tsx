import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import style from './style.module.scss'

export type SortOrder = 'default' | 'price-asc' | 'price-desc'

const NEXT_SORT_ORDER: Record<SortOrder, SortOrder> = {
  default: 'price-asc',
  'price-asc': 'price-desc',
  'price-desc': 'default',
}

interface Props {
  value: SortOrder
  onChange: (value: SortOrder) => void
}

export const CatalogSort: FC<Props> = ({ value, onChange }) => {
  const { t } = useTranslation()

  const label =
    value === 'price-asc'
      ? t('catalog.sortAsc')
      : value === 'price-desc'
        ? t('catalog.sortDesc')
        : t('catalog.sort')

  return (
    <button
      type="button"
      className={style.sortButton}
      aria-pressed={value !== 'default'}
      onClick={() => onChange(NEXT_SORT_ORDER[value])}
    >
      <span>{label}</span>
    </button>
  )
}
