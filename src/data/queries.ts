import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { fetchRecentAlerts } from '../api/alerts'
import { fetchMeta, fetchOptions } from '../api/common'
import { fetchNotice, fetchNoticePage, fetchRecommended, fetchSeries } from '../api/notices'
import type { Page } from '../api/types'
import type { NoticeFilters } from '../rules/filter'
import type { AlertSettings } from '../stores/profileStore'
import type { Profile } from '../types/profile'
import { DEPARTMENTS, GRADES, KEYWORDS, SEMESTERS } from '../constants/options'
import { fetchNotices } from './notices'

// 공지 데이터는 자주 바뀌지 않으므로 한 번 받은 목록을 화면 사이에서 다시 쓴다.
const STALE_TIME = 1000 * 60 * 30

export const noticeKeys = {
  all: ['notices'] as const,
}

// 선택지를 받기 전이나 받지 못했을 때 쓰는 목록
const FALLBACK_OPTIONS = {
  keywords: [...KEYWORDS],
  departments: DEPARTMENTS,
  grades: [...GRADES],
  semesters: [...SEMESTERS],
}

export function useOptions() {
  const query = useQuery({
    queryKey: ['options'],
    queryFn: fetchOptions,
    staleTime: 1000 * 60 * 60,
  })
  return query.data ?? FALLBACK_OPTIONS
}

export function useMeta() {
  return useQuery({ queryKey: ['meta'], queryFn: fetchMeta, staleTime: STALE_TIME })
}

export function useNotices() {
  return useQuery({
    queryKey: noticeKeys.all,
    queryFn: fetchNotices,
    staleTime: STALE_TIME,
  })
}

export function useNotice(id: string | undefined) {
  return useQuery({
    queryKey: noticeKeys.all,
    queryFn: fetchNotices,
    staleTime: STALE_TIME,
    select: (data) => data.notices.find((notice) => notice.id === id) ?? null,
  })
}

const nextPage = <T>(last: Page<T>) =>
  last.page * last.size < last.total ? last.page + 1 : undefined

/** 공지 목록. 더 보기를 누르면 다음 페이지를 이어서 불러온다. */
export function useNoticeList(filters: NoticeFilters, profile: Profile, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['notices', 'list', filters, profile.department, profile.grade],
    queryFn: ({ pageParam }) => fetchNoticePage(filters, profile, pageParam),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    staleTime: STALE_TIME,
    enabled,
  })
}

/** 내 키워드 공지(첫 페이지에 전부)와 다른 공지(페이지로 이어서) */
export function useRecommendedNotices(profile: Profile, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['notices', 'recommended', profile],
    queryFn: ({ pageParam }) => fetchRecommended(profile, pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => nextPage(last.others),
    staleTime: STALE_TIME,
    enabled,
  })
}

export function useNoticeDetail(id: string, profile: Profile) {
  return useQuery({
    queryKey: ['notices', 'detail', id, profile.department, profile.grade],
    queryFn: () => fetchNotice(id, profile),
    staleTime: STALE_TIME,
    // 없는 공지(404)는 다시 시도해도 같으므로 바로 알린다.
    retry: (count, error) => !('status' in error && error.status === 404) && count < 2,
  })
}

export function useNoticeSeries(id: string, enabled: boolean) {
  return useQuery({
    queryKey: ['notices', 'series', id],
    queryFn: () => fetchSeries(id),
    staleTime: STALE_TIME,
    enabled,
  })
}

/** 내 조건으로 서버가 계산한 최근 7일 알림 */
export function useRecentAlerts(
  profile: Profile,
  settings: Pick<AlertSettings, 'newNotice' | 'deadline3' | 'deadline1'>,
) {
  return useQuery({
    queryKey: ['alerts', 'recent', profile, settings],
    queryFn: () => fetchRecentAlerts(profile, settings),
    staleTime: STALE_TIME,
  })
}
