import type { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import style from './style.module.scss'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface Props {
  items: BreadcrumbItem[]
}

export const BreadCrumbs: FC<Props> = ({ items }) => {
  const { t } = useTranslation()

  return (
    <nav className={style.breadcrumbs} aria-label={t('breadcrumbs.label')}>
      <ol className={style.breadcrumbsList}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li
              className={style.breadcrumbsItem}
              key={`${index}-${item.label}`}
            >
              {item.to ? (
                <Link className={style.breadcrumbsLink} to={item.to}>
                  {item.label}
                </Link>
              ) : (
                <span className={style.breadcrumbsCurrent} aria-current="page">
                  {item.label}
                </span>
              )}

              {!isLast && (
                <span className={style.separator} aria-hidden="true">
                  /
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
