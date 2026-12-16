import type { FC } from 'react'

import { useTheme } from '@/hooks/useTheme'

import style from './style.module.scss'

const dark = '🌙'
const light = '☀️'

export const Theme: FC = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <button className={style.theme} type="button" onClick={toggleTheme}>
      {theme === 'light' ? dark : light}
    </button>
  )
}
