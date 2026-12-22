import type { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { ROUTES } from '@/app/routes'

import style from './style.module.scss'

interface Props {
  title: string
  category: string
}

export const BreadCrumbs: FC<Props> = ({ title, category }) => {
  const { t } = useTranslation()
  return (
    <nav className={style.breadcrumbs} aria-label="Breadcrumb">
      <ol className={style.breadcrumbsList}>
        <li className={style.breadcrumbsItem}>
          <Link className={style.breadcrumbsLink} to={ROUTES.CATALOG}>
            {t('header.catalog')}
          </Link>
        </li>

        {category && (
          <li className={style.breadcrumbsItem}>
            <Link
              className={style.breadcrumbsLink}
              to={`${ROUTES.CATALOG}?category=${encodeURIComponent(category)}`}
            >
              {t(`categories.${category}`, {
                defaultValue: category,
              })}
            </Link>
          </li>
        )}

        <li className={style.breadcrumbsItem}>
          <span className={style.breadcrumbsCurrent} aria-current="page">
            {title}
          </span>
        </li>
      </ol>
    </nav>
  )
}
