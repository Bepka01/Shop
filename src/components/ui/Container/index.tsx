import cn from 'classnames'
import type { FC, HTMLAttributes, ReactNode } from 'react'

import style from './style.module.scss'

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export const Container: FC<Props> = ({ children, className, ...props }) => {
  return (
    <div className={cn(style.container, className)} {...props}>
      {children}
    </div>
  )
}
