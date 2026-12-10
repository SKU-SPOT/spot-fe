import { useQuery } from '@tanstack/react-query'
import { fetchNotices } from './notices'

// 공지 데이터는 자주 바뀌지 않으므로 한 번 받은 목록을 화면 사이에서 다시 쓴다.
const STALE_TIME = 1000 * 60 * 30

export const noticeKeys = {
  all: ['notices'] as const,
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
