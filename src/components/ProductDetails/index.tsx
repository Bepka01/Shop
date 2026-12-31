import { type FC, useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useCounter } from 'usehooks-ts'

import { getProductById } from '@/api'
import { ROUTES } from '@/app/routes'
import { useCartFeedback } from '@/hooks/useCartFeedback'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { type BreadcrumbItem, BreadCrumbs } from '../BreadCrumbs'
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
  const { addToCart, isAdded } = useCartFeedback(300)

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    const items: BreadcrumbItem[] = [
      { label: t('header.catalog'), to: ROUTES.CATALOG },
    ]

    if (product?.category) {
      items.push({
        label: t(`categories.${product.category}`, {
          defaultValue: product.category,
        }),
        to: `${ROUTES.CATALOG}?category=${encodeURIComponent(product.category)}`,
      })
    }

    if (product) {
      items.push({ label: product.title })
    }

    return items
  }, [product, t])

  return (
    <div className={style.root}>
      <RequestStatus error={requestError} loading={loading} onRetry={refetch} />

      {hasProduct && product && (
        <>
          <div className={style.breadcrumbsBlock}>
            <BreadCrumbs items={breadcrumbs} />
          </div>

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

                  <button
                    onClick={() => addToCart(id, count)}
                    type="button"
                    className={style.addButton}
                    disabled={isAdded}
                  >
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
