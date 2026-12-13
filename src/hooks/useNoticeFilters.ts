import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { DEFAULT_FILTERS, type NoticeFilters } from '../rules/filter'

/** 검색어·필터·정렬을 URL 쿼리로 읽고 쓴다. 기본값은 쿼리에 남기지 않는다. */
export function useNoticeFilters() {
  const [params, setParams] = useSearchParams()

  const filters = useMemo<NoticeFilters>(() => {
    const scope = params.get('scope')
    return {
      query: params.get('q') ?? '',
      scope: scope === 'campus' || scope === 'external' ? scope : 'all',
      categories: params.get('cat')?.split(',').filter(Boolean) ?? [],
      hideRestricted: params.get('restricted') === 'hide',
      showClosed: params.get('closed') === 'show',
      sort: params.get('sort') === 'latest' ? 'latest' : 'deadline',
    }
  }, [params])

  const update = useCallback(
    (patch: Partial<NoticeFilters>) => {
      const f = { ...filters, ...patch }
      const next = new URLSearchParams()
      if (f.query) next.set('q', f.query)
      if (f.scope !== 'all') next.set('scope', f.scope)
      if (f.categories.length) next.set('cat', f.categories.join(','))
      if (f.hideRestricted) next.set('restricted', 'hide')
      if (f.showClosed) next.set('closed', 'show')
      if (f.sort !== 'deadline') next.set('sort', f.sort)
      setParams(next, { replace: true })
    },
    [filters, setParams],
  )

  const clear = useCallback(
    () => update({ ...DEFAULT_FILTERS, sort: filters.sort }),
    [update, filters.sort],
  )

  return { filters, update, clear }
}
