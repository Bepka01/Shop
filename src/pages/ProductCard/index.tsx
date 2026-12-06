import type { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'

import { ProductDetails } from '@/components/ProductDetails'

import styles from './styles.module.scss'

const isValidProductId = (rawId: string | undefined): rawId is string => {
  if (!rawId) return false
  return /^\d+$/.test(rawId.trim())
}

const ProductCard: FC = () => {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()

  const isValid = isValidProductId(id)
  const productId = isValid ? Number(id) : null

  return (
    <div className={styles.page}>
      <h1>{t('product.title')}</h1>
      {productId !== null && productId > 0 ? (
        <>
          <p>
            {t('product.id')}: {productId}
          </p>
          <ProductDetails id={productId} />
        </>
      ) : (
        <p>{t('product.notFound', { defaultValue: 'Товар не найден' })}</p>
      )}
    </div>
  )
}

export default ProductCard
