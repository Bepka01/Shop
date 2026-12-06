import type { FC } from 'react'
import { Route, Routes } from 'react-router-dom'

import { Layout } from '@/components/Layout'
import { About, Cart, Catalog, Login, NotFound, ProductCard } from '@/pages'

import { ROUTES } from './routes'

const AppRoutes: FC = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.CATALOG} element={<Catalog />} />
        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.CART} element={<Cart />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.PRODUCT} element={<ProductCard />} />
        <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
