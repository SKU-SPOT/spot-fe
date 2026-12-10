import type { PeriodInfo } from '../types/notice'
import { daysUntil, endOf, formatDate, startOf } from './date'

/** 마감 강조색은 마감까지 이 일수 이하일 때만 쓴다. */
export const DEADLINE_SOON_DAYS = 3

export type DeadlineView =
  | { kind: 'dday'; label: string; date: string; days: number; soon: boolean }
  | { kind: 'closed'; label: '마감'; date: string }
  /** 날짜를 정할 수 없거나 안내가 없는 경우. 목록에서는 '기한 확인 필요'로 묶는다. */
  | { kind: 'check'; label: string; date: '원문 확인' }

export function getDeadlineView(period: PeriodInfo, now: Date): DeadlineView {
  const { deadline } = period

  if (deadline.kind === 'unclear') return { kind: 'check', label: deadline.text, date: '원문 확인' }
  if (deadline.kind === 'none') return { kind: 'check', label: '기한 안내 없음', date: '원문 확인' }

  const date = formatDate(deadline.at)
  if (now > endOf(deadline.at)) return { kind: 'closed', label: '마감', date }

  const days = daysUntil(deadline.at, now)
  return {
    kind: 'dday',
    label: days === 0 ? 'D-day' : `D-${days}`,
    date,
    days,
    soon: days <= DEADLINE_SOON_DAYS,
  }
}

export type RecruitStatus = '모집 예정' | '모집 중' | '마감 전' | '마감' | '기한 확인 필요'

/**
 * 시작일이 없으면 모집이 이미 시작됐는지 알 수 없으므로 '모집 중' 대신 '마감 전'을 쓴다.
 */
export function getRecruitStatus(period: PeriodInfo, now: Date): RecruitStatus {
  const { deadline, start } = period
  if (deadline.kind !== 'date') return '기한 확인 필요'
  if (now > endOf(deadline.at)) return '마감'
  if (!start) return '마감 전'
  if (now < startOf(start)) return '모집 예정'
  return '모집 중'
}

export function isClosed(period: PeriodInfo, now: Date): boolean {
  return period.deadline.kind === 'date' && now > endOf(period.deadline.at)
}

/** 마감 알림은 원문에 날짜가 있는 공지만 만든다. */
export function canAlertDeadline(period: PeriodInfo): boolean {
  return period.deadline.kind === 'date'
}

/** 마감이 가까운 순. 날짜가 없는 공지는 뒤로 보낸다. */
export function compareByDeadline(a: PeriodInfo, b: PeriodInfo): number {
  const at = (p: PeriodInfo) =>
    p.deadline.kind === 'date' ? endOf(p.deadline.at).getTime() : Number.POSITIVE_INFINITY
  return at(a) - at(b)
}
