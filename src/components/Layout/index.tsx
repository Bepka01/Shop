import { type Dispatch, type FC, type SetStateAction, useState } from 'react'
import { Outlet } from 'react-router-dom'

import { Footer } from '../Footer'
import { Header } from '../Header'
import { Container } from '../ui/Container'
import style from './style.module.scss'

export type AppOutletContext = {
  searchQuery: string
  setSearchQuery: Dispatch<SetStateAction<string>>
}

export const Layout: FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  return (
    <div className={style.layout}>
      <Header value={searchQuery} onChange={setSearchQuery} />
      <main className={style.main}>
        <Container>
          <Outlet context={{ searchQuery, setSearchQuery }} />
        </Container>
      </main>
      <Footer />
    </div>
  )
}
