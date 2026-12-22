import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { SORT_ORDER, type SortOrder } from '@/constants'

import style from './style.module.scss'

export type { SortOrder } from '@/constants'

const NEXT_SORT_ORDER: Record<SortOrder, SortOrder> = {
  [SORT_ORDER.default]: SORT_ORDER.priceAsc,
  [SORT_ORDER.priceAsc]: SORT_ORDER.priceDesc,
  [SORT_ORDER.priceDesc]: SORT_ORDER.default,
}

const SORT_LABEL_KEYS: Record<SortOrder, string> = {
  [SORT_ORDER.default]: 'catalog.sort',
  [SORT_ORDER.priceAsc]: 'catalog.sortAsc',
  [SORT_ORDER.priceDesc]: 'catalog.sortDesc',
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
      aria-pressed={value !== SORT_ORDER.default}
      onClick={() => onChange(NEXT_SORT_ORDER[value])}
    >
      <span>{t(SORT_LABEL_KEYS[value])}</span>
    </button>
  )
}
