import style from './style.module.scss'

interface Item {
  id: string | number
  image: string
  title: string
  price: number
  rating: {
    rate: number
    count: number
  }
}

interface ProductListProps {
  items: Item[]
}

export const ProductList = ({ items }: ProductListProps) => {
  return (
    <ul className={style.list}>
      {items.map((item) => (
        <li key={item.id} className={style.card}>
          <div className={style.imgBlock}>
            <img className={style.img} src={item.image} alt={item.title} />
          </div>

          <p className={style.title}>{item.title}</p>

          <span className={style.rating}>
            {item.rating.rate} · {item.rating.count} ratings
          </span>

          <div className={style.price}>
            ${item.price} <span>+</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
