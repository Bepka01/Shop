import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '../ui/Button'
import { ErrorMessage } from '../ui/ErrorMessage'
import { Loader } from '../ui/Loader'
import style from './style.module.scss'

type ErrorCode = 'server' | 'network' | 'unknown'

const ERROR_CODES: ReadonlySet<string> = new Set<ErrorCode>([
  'server',
  'network',
  'unknown',
])

interface Props {
  loading: boolean
  error: string | null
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
        <span className={style.text}>
          {loadingText ?? t('common.loading', 'Загрузка...')}
        </span>
      </div>
    )
  }

  if (error) {
    const translationKey = ERROR_CODES.has(error)
      ? `errors.${error}`
      : 'errors.unknown'

    return (
      <div className={style.status}>
        <ErrorMessage message={t(translationKey)} />
        <Button type="button" onClick={onRetry}>
          {retryText ?? t('common.retry', 'Повторить')}
        </Button>
      </div>
    )
  }

  return null
}
