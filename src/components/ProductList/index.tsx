import type { FC } from 'react'

import type { Product } from '@/types'

import { ProductCard } from '../ProductCard'
import style from './style.module.scss'

interface Props {
  items: Product[]
}

export const ProductList: FC<Props> = ({ items }) => {
  return (
    <ul className={style.list}>
      {items.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </ul>
  )
}
