import type { AlertSettings } from '../stores/profileStore'
import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'
import { addDays, endOf, toDateKey } from './date'
import { hasCategories, isRecommended, isRestricted } from './match'

export type AlertKind = 'new' | 'deadline3' | 'deadline1'

export type AlertItem = {
  id: string
  kind: AlertKind
  notice: Notice
  /** 알림이 생긴 날짜 'YYYY-MM-DD' */
  date: string
}

export const ALERT_LABEL: Record<AlertKind, string> = {
  new: '새 공지',
  deadline3: '마감 3일 전',
  deadline1: '마감 1일 전',
}

/** 알림 목록은 최근 7일만 보여 준다. */
export const ALERT_DAYS = 7

type Settings = Pick<AlertSettings, 'newNotice' | 'deadline3' | 'deadline1'>

/**
 * 내 조건에 맞는 공지(관심 키워드 일치, 제한에 걸리지 않음)로 알림 목록을 만든다.
 * 분야 분류가 아직 없으면 키워드로 고를 수 없으므로 학과·학년 제한만 본다.
 * 새 공지 알림은 게시일이 있는 공지만, 마감 알림은 확인 필요 표시가 없는 날짜만 만든다.
 */
export function buildAlerts(
  notices: Notice[],
  profile: Profile,
  settings: Settings,
  now: Date,
): AlertItem[] {
  const today = toDateKey(now)
  const from = addDays(today, -(ALERT_DAYS - 1))
  const inRange = (date: string) => date >= from && date <= today
  const items: AlertItem[] = []
  const classified = hasCategories(notices)
  const matches = (n: Notice) =>
    classified ? isRecommended(n, profile) : !isRestricted(n, profile)

  for (const notice of notices) {
    if (!matches(notice)) continue

    if (settings.newNotice && notice.postedAt && inRange(notice.postedAt)) {
      items.push({ id: `${notice.id}-new`, kind: 'new', notice, date: notice.postedAt })
    }

    // uncertain(확인 필요) 날짜는 알림을 만들지 않는다.
    const { deadline } = notice.info.period
    if (deadline.kind !== 'date' || now > endOf(deadline.at)) continue

    for (const [kind, days] of [
      ['deadline3', 3],
      ['deadline1', 1],
    ] as const) {
      const date = addDays(deadline.at, -days)
      if (settings[kind] && inRange(date)) {
        items.push({ id: `${notice.id}-${kind}`, kind, notice, date })
      }
    }
  }

  return items.sort((a, b) => b.date.localeCompare(a.date) || a.kind.localeCompare(b.kind))
}
