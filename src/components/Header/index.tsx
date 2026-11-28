import cn from 'classnames'
import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router'

import LanguageSwitcher from '../LanguageSwitcher'
import { Theme } from '../Theme'
import { Container } from '../ui/Container'
import { Input } from '../ui/Input'
import style from './style.module.scss'

const NAV_LINKS = [
  { to: '/', label: 'header.catalog' },
  { to: '/about', label: 'header.about' },
] as const

const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(style.navLink, { [style.active]: isActive })

export const Header = () => {
  const { t } = useTranslation()

  return (
    <header className={style.header}>
      <Container className={style.inner}>
        <Link className={style.logo} to="/">
          Forma
        </Link>
        <nav className={style.nav}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={getNavLinkClass}>
              {t(label)}
            </NavLink>
          ))}
        </nav>
        <Input variant="search" placeholder={t('header.search')} />
        <div className={style.action}>
          <LanguageSwitcher />

          <Theme />
          <NavLink to="/login" className={getNavLinkClass}>
            {t('header.login')}
          </NavLink>
          <Link className={style.bag} to="/cart">
            {t('header.cart')} · 0
          </Link>
        </div>
      </Container>
    </header>
  )
}
