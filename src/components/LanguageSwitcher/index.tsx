import cn from 'classnames'
import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import style from './style.module.scss'

const LANGUAGES = ['en', 'ru'] as const
type Language = (typeof LANGUAGES)[number]

export const LanguageSwitcher: FC = () => {
  const { i18n } = useTranslation()

  const currentLang: Language = i18n.language.startsWith('en') ? 'en' : 'ru'

  const handleLanguageChange = (lang: Language) => {
    if (lang !== currentLang) {
      i18n.changeLanguage(lang)
    }
  }

  return (
    <div className={style.switcher} role="group" aria-label="Language switcher">
      {LANGUAGES.map((lang) => {
        const isActive = currentLang === lang

        return (
          <button
            key={lang}
            type="button"
            onClick={() => handleLanguageChange(lang)}
            className={cn(style.button, { [style.active]: isActive })}
          >
            {lang.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageSwitcher
