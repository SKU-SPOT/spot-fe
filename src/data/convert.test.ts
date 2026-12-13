import { describe, expect, it } from 'vitest'
import { parseCsv, toNotice, toNoticeData, type Row } from './convert'

const HEADER = [
  'id',
  '시리즈 id',
  '출처',
  '제목',
  '첨부파일',
  'url',
  '관련 url',
  '게시일',
  '모집시작일',
  '모집마감일',
  '마감일 근거',
  '운영시작일',
  '운영종료일',
  '대상',
  '대상 근거',
  '대상 학년',
  '대상 학과',
  '대상 신분',
  '대상 나이',
  '대상 범위',
  '문의',
  '수집시각',
  '확인 필요',
  '모집 정원',
  '최소 인원',
  '현재 인원',
  '비교과 포인트',
  '운영 시간/횟수',
  '프로그램 구분',
  '이수 구분',
  '년도/학기',
  '분반',
]

const row = (p: Row): Row => ({ ...Object.fromEntries(HEADER.map((h) => [h, ''])), ...p })

describe('parseCsv', () => {
  it('따옴표 안의 쉼표, 줄바꿈, 따옴표를 처리한다', () => {
    const csv = '﻿a,b\r\n"1,2","줄\n바꿈 ""인용"""\r\n3,\n'
    expect(parseCsv(csv)).toEqual([
      { a: '1,2', b: '줄\n바꿈 "인용"' },
      { a: '3', b: '' },
    ])
  })
})

describe('toNotice', () => {
  it('확인 필요가 있으면 마감일을 uncertain으로 둔다', () => {
    const n = toNotice(
      row({
        id: 'a',
        제목: '공모전',
        출처: '진로취업처 대학 일자리 플러스 본부(외부활동)',
        모집마감일: '2026-12-13',
        '마감일 근거': 'OCR: 접수 ~12.13',
        '확인 필요': 'OCR 마감일',
        '대상 범위': '외부',
      }),
    )
    expect(n.source.name).toBe('진로취업처 외부활동')
    expect(n.scope).toBe('external')
    expect(n.info.period).toEqual({
      status: 'provided',
      location: 'image',
      detail: 'OCR: 접수 ~12.13',
      deadline: { kind: 'uncertain', at: '2026-12-13', reasons: ['OCR 마감일'] },
    })
  })

  it('빈 칸은 못 찾은 것으로 보고 제한을 만들지 않는다', () => {
    const n = toNotice(row({ id: 'b', 제목: '특강', 출처: '서경대 홈페이지' }))
    expect(n.info.target).toEqual({ status: 'unverified' })
    expect(n.info.period).toEqual({ status: 'unverified', deadline: { kind: 'none' } })
    expect(n.restriction).toBeUndefined()
    expect(n.scope).toBeNull()
    expect(n.postedAt).toBeNull()
  })

  it('전체 학년은 제한이 아니고, 단과대는 학과와 나눠 둔다', () => {
    expect(
      toNotice(row({ id: 'c', 제목: 't', '대상 학년': '1,2,3,4' })).restriction,
    ).toBeUndefined()
    expect(
      toNotice(row({ id: 'd', 제목: 't', '대상 학년': '3,4', '대상 학과': '이공대학 | 경영학부' }))
        .restriction,
    ).toEqual({
      grades: [3, 4],
      departments: ['경영학부'],
      colleges: ['이공대학'],
      text: '3·4학년 · 이공대학, 경영학부',
    })
  })

  it('포털 공지는 나눈 값으로 대상을 쓰고 포털 정보를 담는다', () => {
    const n = toNotice(
      row({
        id: 'e',
        제목: '멘토링',
        출처: '포탈 비교과 프로그램',
        대상: '1, 2, 3, 4 학년, 공통학과, 소프트웨어학과, …',
        '대상 근거': '포털 모집 대상',
        '대상 학년': '1,2,3,4',
        '년도/학기': '2026 2학기',
        '비교과 포인트': '3',
        첨부파일: '[{"name": "포스터.png", "local": null, "url": "https://x/1.png"}]',
      }),
    )
    expect(n.info.target).toEqual({
      status: 'provided',
      value: '전체 학년, 공통학과',
      location: 'portal',
    })
    expect(n.portal).toEqual({ term: '2026 2학기', points: '3' })
    expect(n.attachments).toEqual([{ name: '포스터.png', url: 'https://x/1.png' }])
  })
})

describe('toNoticeData', () => {
  it('가장 늦은 수집 시각을 남긴다', () => {
    const data = toNoticeData([
      row({ id: 'a', 제목: 'a', 수집시각: '2026-12-02 22:30' }),
      row({ id: 'b', 제목: 'b', 수집시각: '2026-12-03 16:03' }),
    ])
    expect(data.collectedAt).toBe('2026-12-03T16:03')
    expect(data.notices).toHaveLength(2)
  })
})
