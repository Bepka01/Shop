import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import styles from './styles.module.scss'

const About: FC = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.page}>
      <h1>{t('header.about')}</h1>
    </div>
  )
}

export default About
