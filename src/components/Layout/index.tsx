import { Outlet } from 'react-router'

import { Footer } from '../Footer'
import { Header } from '../Header'
import { Container } from '../ui/Container'
import style from './style.module.scss'

export const Layout = () => {
  return (
    <div className={style.layout}>
      <Header />
      <main className={style.main}>
        <Container className={style.inner}>
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  )
}
