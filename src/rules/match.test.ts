import { describe, expect, it } from 'vitest'
import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'
import {
  hasCategories,
  isRecommended,
  isRestricted,
  needsDepartmentCheck,
  splitByProfile,
} from './match'

const notice = (p: Partial<Notice>): Notice => ({
  id: '1',
  title: '공지',
  categories: ['공모전'],
  postedAt: '2026-12-01',
  source: { name: '학교 홈페이지', url: 'https://www.skuniv.ac.kr/notice/1' },
  scope: 'campus',
  info: {
    target: { status: 'provided', value: '재학생' },
    period: { status: 'unverified', deadline: { kind: 'none' } },
  },
  ...p,
})

const profile = (p: Partial<Profile> = {}): Profile => ({
  department: '소프트웨어학과',
  grade: 2,
  semester: 2,
  keywords: ['공모전'],
  ...p,
})

describe('isRestricted', () => {
  const upper = notice({ restriction: { grades: [3, 4], text: '3·4학년' } })

  it('원문에 적힌 학년 제한에 걸리면 제한', () => {
    expect(isRestricted(upper, profile({ grade: 2 }))).toBe(true)
    expect(isRestricted(upper, profile({ grade: 3 }))).toBe(false)
  })

  it('제한이 없거나 내 학년을 모르면 거르지 않는다', () => {
    expect(isRestricted(notice({}), profile())).toBe(false)
    expect(isRestricted(upper, profile({ grade: null }))).toBe(false)
  })

  it('학과 제한도 같은 방식으로 본다', () => {
    const dept = notice({ restriction: { departments: ['미용예술학과'], text: '미용예술학과' } })
    expect(isRestricted(dept, profile())).toBe(true)
    expect(isRestricted(dept, profile({ department: null }))).toBe(false)
  })

  it('단과대가 함께 적힌 제한은 학과로 거르지 않는다', () => {
    const college = notice({
      restriction: {
        departments: ['경영학부'],
        colleges: ['이공대학'],
        text: '이공대학, 경영학부',
      },
    })
    expect(isRestricted(college, profile())).toBe(false)
  })
})

describe('needsDepartmentCheck', () => {
  const college = notice({
    restriction: { departments: ['경영학부'], colleges: ['이공대학'], text: '이공대학, 경영학부' },
  })

  it('단과대 제한이 있고 내 학과가 따로 적혀 있지 않으면 확인 필요', () => {
    expect(needsDepartmentCheck(college, profile())).toBe(true)
    expect(needsDepartmentCheck(college, profile({ department: '경영학부' }))).toBe(false)
    expect(needsDepartmentCheck(college, profile({ department: null }))).toBe(false)
  })

  it('단과대 제한이 없으면 확인하지 않는다', () => {
    const dept = notice({ restriction: { departments: ['경영학부'], text: '경영학부' } })
    expect(needsDepartmentCheck(dept, profile())).toBe(false)
  })
})

describe('isRecommended', () => {
  it('키워드가 맞고 제한에 걸리지 않아야 추천', () => {
    expect(isRecommended(notice({}), profile())).toBe(true)
    expect(isRecommended(notice({ categories: ['봉사'] }), profile())).toBe(false)
    expect(isRecommended(notice({ restriction: { grades: [4], text: '4학년' } }), profile())).toBe(
      false,
    )
  })

  it('보조 분야가 맞아도 추천', () => {
    expect(isRecommended(notice({ categories: ['봉사', '공모전'] }), profile())).toBe(true)
  })
})

describe('hasCategories', () => {
  it('분야가 붙은 공지가 하나라도 있어야 분류된 것으로 본다', () => {
    expect(hasCategories([notice({ categories: [] })])).toBe(false)
    expect(hasCategories([notice({ categories: [] }), notice({})])).toBe(true)
  })
})

describe('splitByProfile', () => {
  it('내 키워드 공지와 다른 공지로 나눈다', () => {
    const a = notice({ id: 'a' })
    const b = notice({ id: 'b', categories: ['봉사'] })
    const { mine, others } = splitByProfile([a, b], profile())
    expect(mine.map((n) => n.id)).toEqual(['a'])
    expect(others.map((n) => n.id)).toEqual(['b'])
  })
})
