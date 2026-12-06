import cn from 'classnames'
import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { Container } from '../ui/Container'
import style from './style.module.scss'

interface Props {
  className?: string
}

export const Footer: FC<Props> = ({ className }) => {
  const { t } = useTranslation()

  return (
    <footer className={cn(style.footer, className)}>
      <Container className={style.inner}>
        <span className={style.brand}>forma / {t('footer.brand')}</span>
      </Container>
    </footer>
  )
}
