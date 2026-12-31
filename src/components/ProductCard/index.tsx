import { type FC, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { useCartFeedback } from '@/hooks/useCartFeedback'

import fallbackImage from '../../assets/product-placeholder.jpeg'
import { Button } from '../ui/Button'
import style from './style.module.scss'
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

interface Props {
  id: number
  title: string
  image: string
  price: number
  rate: number
  count: number
}
export const ProductCard: FC<Props> = ({
  title,
  image,
  id,
  rate,
  count,
  price,
}) => {
  const { t } = useTranslation()
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(image) && !imageFailed
  const { addToCart, isAdded } = useCartFeedback(300)
  return (
    <li className={style.card}>
      <Link className={style.link} to={`/products/${id}`}>
        <div className={style.imgBlock}>
          {showImage ? (
            <img
              className={style.img}
              src={image}
              alt={title}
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

        <p className={style.title}>{title}</p>

        <span className={style.rating}>
          {t('catalog.rating', {
            rate: rate,
            count: count,
          })}
        </span>
      </Link>

      <div className={style.footer}>
        <span className={style.price}>{priceFormatter.format(price)}</span>
        <Button
          type="button"
          className={style.cartButton}
          onClick={() => addToCart(id, 1)}
          disabled={isAdded}
          unstyled
          aria-label={t('catalog.addToCart')}
          title={t('catalog.addToCart')}
        >
          +
        </Button>
      </div>
    </li>
  )
}
