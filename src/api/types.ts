import type { Notice } from '../types/notice'

/** 내 조건(학과·학년)을 보냈을 때만 붙는다. */
export type NoticeMatch = {
  restricted: boolean
  departmentCheck: boolean
}

export type NoticeItem = Notice & { match?: NoticeMatch }

export type Page<T> = {
  items: T[]
  total: number
  page: number
  size: number
}

export type Options = {
  keywords: string[]
  departments: string[]
  grades: number[]
  semesters: number[]
}

export type Meta = {
  /** 마지막 수집 시각 'YYYY-MM-DDTHH:mm'. 적재 전이면 null */
  collectedAt: string | null
  total: number
  open: number
  byScope: { campus: number; mixed: number; external: number; unknown: number }
  classified: boolean
}

export type RecentAlert = {
  /** 공지 id와 종류를 이은 값 */
  id: string
  kind: 'new' | 'deadline3' | 'deadline1'
  /** 알림이 생긴 날짜 'YYYY-MM-DD' */
  date: string
  notice: NoticeItem
}
