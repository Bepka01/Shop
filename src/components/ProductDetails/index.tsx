import { type FC, useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useCounter } from 'usehooks-ts'

import { getProductById } from '@/api'
import { ROUTES } from '@/app/routes'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { RequestStatus } from '../RequestStatus'
import { Button } from '../ui/Button'
import style from './style.module.scss'

interface Props {
  id: number
}

export const ProductDetails: FC<Props> = ({ id }) => {
  const fetchProductById = useCallback(() => getProductById(id), [id])
  const { count, increment, decrement } = useCounter(1)
  const {
    data: product,
    error,
    loading,
    refetch,
  } = useFetch<Product>(fetchProductById)

  const { t } = useTranslation()
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const isNotFound = !loading && error === 'notFound'
  const isEmptyResponse = !loading && !error && !product
  const hasProduct = !loading && !error && Boolean(product)
  const requestError = error === 'notFound' ? null : error
  const isImageFailed = Boolean(
    product?.image && failedImageSrc === product.image,
  )

  return (
    <div className={style.root}>
      <RequestStatus error={requestError} loading={loading} onRetry={refetch} />

      {hasProduct && product && (
        <>
          <nav className={style.breadcrumbs} aria-label="Breadcrumb">
            <ol className={style.breadcrumbsList}>
              <li className={style.breadcrumbsItem}>
                <Link className={style.breadcrumbsLink} to={ROUTES.CATALOG}>
                  {t('header.catalog')}
                </Link>
              </li>

              {product.category && (
                <li className={style.breadcrumbsItem}>
                  <Link
                    className={style.breadcrumbsLink}
                    to={`${ROUTES.CATALOG}?category=${encodeURIComponent(product.category)}`}
                  >
                    {t(`categories.${product.category}`, {
                      defaultValue: product.category,
                    })}
                  </Link>
                </li>
              )}

              <li className={style.breadcrumbsItem}>
                <span className={style.breadcrumbsCurrent} aria-current="page">
                  {product.title}
                </span>
              </li>
            </ol>
          </nav>

          <div className={style.layout}>
            <div className={style.media}>
              {isImageFailed ? (
                <div className={style.mediaFallback}>
                  {t('product.imageUnavailable')}
                </div>
              ) : (
                <img
                  loading="lazy"
                  src={product.image}
                  alt={product.title}
                  onError={() => setFailedImageSrc(product.image)}
                />
              )}
            </div>

            <div className={style.info}>
              <h1 className={style.title}>{product.title}</h1>

              {product.rating && (
                <p className={style.rating}>
                  {product.rating.rate} ★ {product.rating.count}{' '}
                  {t('product.reviews')}
                </p>
              )}

              <p className={style.price}>
                {product.price} {t('common.currency')}
              </p>

              <p className={style.description}>{product.description}</p>

              <div className={style.purchaseBlock}>
                <span className={style.quantityLabel}>
                  {t('product.quantity')}
                </span>

                <div className={style.purchaseRow}>
                  <div className={style.stepper}>
                    <Button
                      unstyled
                      type="button"
                      disabled={count <= 1}
                      onClick={() => {
                        decrement()
                      }}
                      aria-label={t('cart.decrease')}
                    >
                      −
                    </Button>
                    <span>{count}</span>
                    <Button
                      unstyled
                      type="button"
                      disabled={count >= 10}
                      onClick={() => {
                        increment()
                      }}
                      aria-label={t('cart.increase')}
                    >
                      +
                    </Button>
                  </div>

                  <button type="button" className={style.addButton}>
                    {t('product.addToCart')}
                  </button>
                </div>
              </div>

              <div className={style.noteCard}>
                <p className={style.noteTitle}>
                  {t('product.descriptionTitle')}
                </p>
                <p className={style.noteText}>
                  {t('product.descriptionSubtitle')}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {isNotFound && (
        <div className={style.stateBox}>{t('product.notFound')}</div>
      )}
      {isEmptyResponse && (
        <div className={style.stateBox}>{t('common.empty')}</div>
      )}
    </div>
  )
}
