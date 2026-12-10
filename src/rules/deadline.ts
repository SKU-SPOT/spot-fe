import type { PeriodInfo } from '../types/notice'
import { daysUntil, endOf, formatDate, startOf } from './date'

/** 마감 강조색은 마감까지 이 일수 이하일 때만 쓴다. */
export const DEADLINE_SOON_DAYS = 3

export type DeadlineView =
  | { kind: 'dday'; label: string; date: string; days: number; soon: boolean }
  | { kind: 'closed'; label: '마감'; date: string }
  /** 마감일을 못 찾았거나 믿기 어려운 경우. 찾은 날짜가 있으면 함께 보여 준다. */
  | { kind: 'check'; label: '기한 확인 필요'; date: string }

const REASON_TEXT: Record<string, string> = {
  'OCR 마감일': '포스터 이미지에서 읽은 날짜',
  '마감일 추정': '신청 기간 표시 없이 찾은 날짜',
  '마감일 지남': '게시일보다 이른 날짜',
  '마감일 먼 미래': '게시일보다 200일 넘게 늦은 날짜',
}

/** 마감일을 확인해야 하는 이유. 수집 데이터의 '확인 필요' 값을 풀어 쓴다. */
export function getUncertainReasons(period: PeriodInfo): string[] {
  if (period.deadline.kind !== 'uncertain') return []
  return period.deadline.reasons.map((r) => REASON_TEXT[r] ?? r)
}

/** 날짜가 있으면 마감 여부를 판단한다. 믿기 어려운 날짜도 지났으면 마감으로 본다. */
export function isClosed(period: PeriodInfo, now: Date): boolean {
  const { deadline } = period
  return deadline.kind !== 'none' && now > endOf(deadline.at)
}

export function getDeadlineView(period: PeriodInfo, now: Date): DeadlineView {
  const { deadline } = period

  if (deadline.kind === 'none') return { kind: 'check', label: '기한 확인 필요', date: '원문 확인' }

  const date = formatDate(deadline.at)
  if (isClosed(period, now)) return { kind: 'closed', label: '마감', date }
  if (deadline.kind === 'uncertain') return { kind: 'check', label: '기한 확인 필요', date }

  const days = daysUntil(deadline.at, now)
  return {
    kind: 'dday',
    label: days === 0 ? 'D-day' : `D-${days}`,
    date,
    days,
    soon: days <= DEADLINE_SOON_DAYS,
  }
}

/** '11.3(월) ~ 11.20(목)', 시작일이 없으면 '~ 11.20(목)' */
export function getPeriodText(period: PeriodInfo): string | null {
  const { deadline, start } = period
  if (deadline.kind === 'none') return null
  const end = formatDate(deadline.at)
  return start ? `${formatDate(start)} ~ ${end}` : `~ ${end}`
}

export type RecruitStatus = '모집 예정' | '모집 중' | '마감 전' | '마감' | '기한 확인 필요'

/**
 * 시작일이 없으면 모집이 이미 시작됐는지 알 수 없으므로 '모집 중' 대신 '마감 전'을 쓴다.
 */
export function getRecruitStatus(period: PeriodInfo, now: Date): RecruitStatus {
  const { deadline, start } = period
  if (isClosed(period, now)) return '마감'
  if (deadline.kind !== 'date') return '기한 확인 필요'
  if (!start) return '마감 전'
  if (now < startOf(start)) return '모집 예정'
  return '모집 중'
}

/** 마감 알림은 확인 필요 표시가 없는 날짜에만 만든다. */
export function canAlertDeadline(period: PeriodInfo): boolean {
  return period.deadline.kind === 'date'
}

/** 마감이 가까운 순. 마감일을 못 찾은 공지는 뒤로 보낸다. */
export function compareByDeadline(a: PeriodInfo, b: PeriodInfo): number {
  const at = (p: PeriodInfo) =>
    p.deadline.kind === 'none' ? Number.POSITIVE_INFINITY : endOf(p.deadline.at).getTime()
  return at(a) - at(b)
}
