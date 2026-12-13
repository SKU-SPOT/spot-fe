export type AlertKind = 'new' | 'deadline3' | 'deadline1'

export const ALERT_LABEL: Record<AlertKind, string> = {
  new: '새 공지',
  deadline3: '마감 3일 전',
  deadline1: '마감 1일 전',
}

/** 알림 목록은 최근 7일만 보여 준다. */
export const ALERT_DAYS = 7
