import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import type { ApiErrorType } from '@/types'

import { Button } from '../ui/Button'
import { ErrorMessage } from '../ui/ErrorMessage'
import { Loader } from '../ui/Loader'
import style from './style.module.scss'

interface Props {
  loading: boolean
  error: ApiErrorType | null
  onRetry: () => void
  loadingText?: string
  retryText?: string
}

export const RequestStatus: FC<Props> = ({
  loading,
  error,
  onRetry,
  loadingText,
  retryText,
}) => {
  const { t } = useTranslation()

  if (loading) {
    return (
      <div className={style.status}>
        <Loader />
        <span className={style.text}>{loadingText ?? t('common.loading')}</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className={style.status}>
        <ErrorMessage message={t(`errors.${error}`)} />
        <Button type="button" onClick={onRetry}>
          {retryText ?? t('common.retry')}
        </Button>
      </div>
    )
  }

  return null
}
