import { type FC, useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { getProductById } from '@/api'
import { useFetch } from '@/hooks/useFetch'
import type { Product } from '@/types'

import { RequestStatus } from '../RequestStatus'

interface Props {
  id: number
}

export const ProductDetails: FC<Props> = ({ id }) => {
  const fetchProductById = useCallback(() => getProductById(id), [id])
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
    <div>
      <RequestStatus error={requestError} loading={loading} onRetry={refetch} />
      {hasProduct && product && (
        <div>
          <h1>{product.title}</h1>
          {isImageFailed ? (
            <div>
              {t('product.imageUnavailable', {
                defaultValue: t('common.empty'),
              })}
            </div>
          ) : (
            <img
              loading="lazy"
              src={product.image}
              alt={product.title}
              width={200}
              onError={() => setFailedImageSrc(product.image)}
            />
          )}
          <p>{product.description}</p>
          <p>
            {t('product.price')}: {product.price} {t('common.currency')}
          </p>
        </div>
      )}
      {isNotFound && <div>{t('product.notFound')}</div>}
      {isEmptyResponse && <div>{t('common.empty')}</div>}
    </div>
  )
}
