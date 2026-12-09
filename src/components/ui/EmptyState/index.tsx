import cn from 'classnames'
import type { FC } from 'react'

import style from './style.module.scss'

interface Props {
  title?: string | null
  className?: string
}

export const EmptyState: FC<Props> = ({ title, className }) => {
  return (
    <div className={cn(style.wrapper, className)}>
      {title && <p className={style.title}>{title}</p>}
    </div>
  )
}
