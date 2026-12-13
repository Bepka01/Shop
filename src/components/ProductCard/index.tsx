import { type FC, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import fallbackImage from '../../assets/product-placeholder.jpeg'
import style from './style.module.scss'
import type { ProductCardItem } from './types'

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

interface Props {
  item: ProductCardItem
}

export const ProductCard: FC<Props> = ({ item }) => {
  const { t } = useTranslation()
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(item.image) && !imageFailed

  return (
    <li className={style.card}>
      <Link className={style.link} to={`/products/${item.id}`}>
        <div className={style.imgBlock}>
          {showImage ? (
            <img
              className={style.img}
              src={item.image}
              alt={item.title}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <img
              className={style.imgFallback}
              src={fallbackImage}
              alt={t('catalog.imageFallback')}
            />
          )}
        </div>

        <p className={style.title}>{item.title}</p>

        <span className={style.rating}>
          {t('catalog.rating', {
            rate: item.rating.rate,
            count: item.rating.count,
          })}
        </span>
      </Link>

      <div className={style.footer}>
        <span className={style.price}>{priceFormatter.format(item.price)}</span>
        <button
          type="button"
          className={style.cartButton}
          disabled
          aria-label={t('catalog.addToCart')}
          title={t('catalog.addToCart')}
        >
          +
        </button>
      </div>
    </li>
  )
}
