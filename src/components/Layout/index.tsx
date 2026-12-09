import type { FC } from 'react'
import { Outlet } from 'react-router-dom'

import { Footer } from '../Footer'
import { Header } from '../Header'
import { Container } from '../ui/Container'
import style from './style.module.scss'

export const Layout: FC = () => {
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
