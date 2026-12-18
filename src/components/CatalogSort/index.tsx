import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import style from './style.module.scss'

export type SortOrder = 'default' | 'price-asc' | 'price-desc'

const NEXT_SORT_ORDER: Record<SortOrder, SortOrder> = {
  default: 'price-asc',
  'price-asc': 'price-desc',
  'price-desc': 'default',
}

const SORT_LABEL_KEYS: Record<SortOrder, string> = {
  default: 'catalog.sort',
  'price-asc': 'catalog.sortAsc',
  'price-desc': 'catalog.sortDesc',
}

interface Props {
  value: SortOrder
  onChange: (value: SortOrder) => void
}

export const CatalogSort: FC<Props> = ({ value, onChange }) => {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      className={style.sortButton}
      aria-pressed={value !== 'default'}
      onClick={() => onChange(NEXT_SORT_ORDER[value])}
    >
      <span>{t(SORT_LABEL_KEYS[value])}</span>
    </button>
  )
}
