import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

interface Props {
  error: string | null
  onRetry: () => void
  loading: boolean
}

export const RequestStatus: FC<Props> = ({ error, onRetry, loading }) => {
  const { t } = useTranslation()

  if (loading) {
    return <p>{t('common.loading')}</p>
  }

  if (error) {
    return (
      <div>
        <p>{t(`errors.${error}`)}</p>
        <button type="button" onClick={onRetry}>
          {t('common.retry')}
        </button>
      </div>
    )
  }

  return null
}
