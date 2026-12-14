import type { FC } from 'react'

import { ProductCard } from '../ProductCard'
import type { ProductCardItem } from '../ProductCard/types'
import style from './style.module.scss'

interface Props {
  items: ProductCardItem[]
}

export const ProductList: FC<Props> = ({ items }) => {
  return (
    <ul className={style.list}>
      {items.map((item) => (
        <ProductCard
          price={item.price}
          key={item.id}
          title={item.title}
          image={item.image}
          id={item.id}
          rate={item.rating.rate}
          count={item.rating.count}
        />
      ))}
    </ul>
  )
}
