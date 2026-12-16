import type { ReactElement, ReactNode } from 'react'

import type { ApiErrorType } from '@/types'

import { ListRenderer } from '../ListRender'
import { RequestStatus } from '../RequestStatus'

interface Props<T> {
  loading: boolean
  error: ApiErrorType | null
  onRetry: () => void
  data: T[] | null
  emptyText: ReactNode
  children: (items: T[]) => ReactNode
  loadingText?: string
  retryText?: string
}

export const RequestBoundary = <T,>({
  loading,
  error,
  onRetry,
  data,
  emptyText,
  children,
  loadingText,
  retryText,
}: Props<T>): ReactElement | null => {
  if (loading || error) {
    return (
      <RequestStatus
        loading={loading}
        error={error}
        onRetry={onRetry}
        loadingText={loadingText}
        retryText={retryText}
      />
    )
  }

  return (
    <ListRenderer data={data} emptyText={emptyText}>
      {children}
    </ListRenderer>
  )
}
