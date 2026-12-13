import { useQuery } from '@tanstack/react-query'
import { fetchMeta, fetchOptions } from '../api/common'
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
