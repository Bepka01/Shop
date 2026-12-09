import { isValidElement, type ReactElement, type ReactNode } from 'react'

import { EmptyState } from '../ui/EmptyState'
import style from './style.module.scss'

interface Props<T> {
  data: T[] | null
  emptyText: ReactNode
  children: (items: T[]) => ReactNode
}

type GenericListRenderer = <T>(props: Props<T>) => ReactElement | null

export const ListRenderer: GenericListRenderer = <T,>({
  data,
  emptyText,
  children,
}: Props<T>): ReactElement | null => {
  if (!data) return null

  if (data.length === 0) {
    if (typeof emptyText === 'string' || emptyText == null) {
      return (
        <div className={style.empty}>
          <EmptyState title={emptyText ?? undefined} />
        </div>
      )
    }

    if (typeof emptyText === 'boolean') {
      return null
    }

    if (isValidElement(emptyText) || Array.isArray(emptyText)) {
      return <div className={style.empty}>{emptyText}</div>
    }

    return <div className={style.empty}>{emptyText}</div>
  }

  return <>{children(data)}</>
}
