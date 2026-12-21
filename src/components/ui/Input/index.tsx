import cn from 'classnames'
import type { FC, InputHTMLAttributes, Ref } from 'react'
import { useId } from 'react'

import style from './style.module.scss'

type InputVariant = 'default' | 'search'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  error?: string
  label?: string
  variant?: InputVariant
  ref?: Ref<HTMLInputElement>
}

export const Input: FC<Props> = ({
  id,
  type = 'text',
  label,
  error,
  variant = 'default',
  className,
  ref,
  ...props
}: Props) => {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={cn(style.wrapper, style[variant], className)}>
      {label && (
        <label htmlFor={inputId} className={style.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        className={cn(style.input, style[`input_${variant}`], {
          [style.inputError]: Boolean(error),
        })}
        type={type}
        {...props}
      />
      {error && <span className={style.error}>{error}</span>}
    </div>
  )
}
