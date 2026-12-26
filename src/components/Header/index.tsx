import cn from 'classnames'
import { type FC } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useSearchParams } from 'react-router-dom'

import { ROUTES } from '@/app/routes'
import { selectTotalQuantity, useCartStore } from '@/stores'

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

export const Header: FC = () => {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('name') ?? ''
  const totalQuantity = useCartStore(selectTotalQuantity)

  return (
    <header className={style.header}>
      <Container className={style.inner}>
        <div className={style.topRow}>
          <Link className={style.logo} to="/">
            Forma
          </Link>

          <nav className={style.nav} aria-label="Main navigation">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink key={to} to={to} className={getNavLinkClass}>
                {t(label)}
              </NavLink>
            ))}
          </nav>

          <div className={style.search}>
            <Input
              value={q}
              onChange={(e) => {
                const value = e.target.value
                setSearchParams(
                  (prev) => {
                    const next = new URLSearchParams(prev)
                    if (value) next.set('name', value)
                    else next.delete('name')
                    return next
                  },
                  { replace: true },
                )
              }}
              name="search"
              type="search"
              aria-label={t('header.search')}
              variant="search"
              placeholder={t('header.search')}
            />
          </div>

          <Link className={style.bag} to={ROUTES.CART}>
            {t('header.cart')} · {totalQuantity}
          </Link>
        </div>

        <div className={style.bottomRow}>
          <div className={style.controls}>
            <LanguageSwitcher />
            <Theme />
          </div>

          <NavLink to={ROUTES.LOGIN} className={getNavLinkClass}>
            {t('header.login')}
          </NavLink>
        </div>
      </Container>
    </header>
  )
}
