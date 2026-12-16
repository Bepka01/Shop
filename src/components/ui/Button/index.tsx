import cn from 'classnames'
import type { ButtonHTMLAttributes, FC } from 'react'

import { Loader } from '../Loader'
import style from './style.module.scss'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  align?: 'center' | 'left'
  isLoading?: boolean
  unstyled?: boolean
}

export const Button: FC<Props> = ({
  children,
  variant = 'primary',
  isLoading = false,
  disabled,
  className,
  align = 'center',
  type = 'button',
  unstyled = false,
  ...props
}) => {
  const isDisabled = disabled || isLoading
  const classes = unstyled
    ? className
    : cn(style.button, style[variant], style[align], className)

  return (
    <button {...props} disabled={isDisabled} type={type} className={classes}>
      {isLoading ? <Loader size="sm" /> : children}
    </button>
  )
}
