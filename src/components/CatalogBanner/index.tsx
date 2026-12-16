import { useTranslation } from 'react-i18next'

import bannerImg from '../../assets/BannerImg.svg'
import { Button } from '../ui/Button'
import style from './style.module.scss'

export const CatalogBanner = () => {
  const { t } = useTranslation()

  const scrollToProducts = () => {
    document
      .getElementById('catalog-products')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={style.banner}>
      <div className={style.content}>
        <span className={style.collection}>{t('catalog.collection')}</span>

        <h1 className={style.heading}>{t('catalog.heroTitle')}</h1>

        <div className={style.bodyRow}>
          <p className={style.description}>{t('catalog.heroDescription')}</p>

          <div className={style.mobileMedia}>
            <img
              className={style.mobileImage}
              src={bannerImg}
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>

        <div className={style.actions}>
          <Button onClick={scrollToProducts}>{t('catalog.explore')} →</Button>
        </div>
      </div>

      <div className={style.desktopMedia}>
        <img
          className={style.desktopImage}
          src={bannerImg}
          alt=""
          aria-hidden="true"
        />
        <span aria-hidden="true">EVERYDAY</span>
      </div>
    </section>
  )
}
