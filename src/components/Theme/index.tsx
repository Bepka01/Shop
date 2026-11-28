import { useTheme } from '@/hooks/useTheme'

import style from './style.module.scss'

const dark = '🌙'
const light = '☀️'

export const Theme = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <button className={style.theme} onClick={toggleTheme}>
      {theme === 'light' ? dark : light}
    </button>
  )
}
