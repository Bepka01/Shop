import cn from 'classnames'
import type { FC } from 'react'

import style from './style.module.scss'

interface Props {
  message: string
  className?: string
}

export const ErrorMessage: FC<Props> = ({ message, className }) => {
  return (
    <div role="alert" className={cn(style.wrapper, className)}>
      <p className={style.message}>{message}</p>
    </div>
  )
}
