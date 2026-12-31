import { type FC } from 'react'
import { Outlet } from 'react-router-dom'

import { useCartSync } from '@/hooks/useCartSync'

import { Footer } from '../Footer'
import { Header } from '../Header'
import { Container } from '../ui/Container'
import style from './style.module.scss'

export const Layout: FC = () => {
  useCartSync()

  return (
    <div className={style.layout}>
      <Header />
      <main className={style.main}>
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  )
}
