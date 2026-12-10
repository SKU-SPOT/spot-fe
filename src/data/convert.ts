// spot-be의 programs.csv 한 행을 화면에서 쓰는 Notice로 바꾼다.
// scripts/build-notices.ts에서 Node로 바로 실행하므로 타입만 가져오고 확장자를 붙인다.
import type { InfoItem, InfoLocation, Notice, NoticeData, Scope } from '../types/notice.ts'

export type Row = Record<string, string>

/** 따옴표 안의 쉼표·줄바꿈을 처리하는 CSV 파서 */
export function parseCsv(text: string): Row[] {
  const records: string[][] = []
  let field = ''
  let record: string[] = []
  let quoted = false

  const src = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  for (let i = 0; i < src.length; i++) {
    const c = src[i]
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        field += '"'
        i++
      } else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') {
      record.push(field)
      field = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++
      record.push(field)
      records.push(record)
      record = []
      field = ''
    } else field += c
  }
  if (field || record.length) {
    record.push(field)
    records.push(record)
  }

  const [header, ...body] = records
  return body
    .filter((r) => r.some(Boolean))
    .map((r) => Object.fromEntries(header.map((key, i) => [key, r[i] ?? ''])))
}

const SOURCE_NAME: Record<string, string> = {
  '서경대 홈페이지': '학교 홈페이지',
  '포탈 비교과 프로그램': '비교과 포털',
  '진로취업처 대학 일자리 플러스 본부(외부활동)': '진로취업처 외부활동',
  '진로취업처 대학 일자리 플러스 본부(공지사항)': '진로취업처',
  '대학혁신지원 사업단': '대학혁신지원사업단',
  '창업 지원단': '창업지원단',
  '창의 산학 교육원': '창의산학교육원',
}

const SCOPE: Record<string, Scope> = {
  서경대: 'campus',
  '서경대+외부': 'mixed',
  외부: 'external',
}

const TEXT_LIMIT = 200
const ALL_GRADES = [1, 2, 3, 4]
/** 제한 문구에 그대로 적을 학과 수 */
const NAME_LIMIT = 3

const split = (value: string, sep: string) =>
  value
    .split(sep)
    .map((v) => v.trim())
    .filter(Boolean)

const clip = (value: string) =>
  value.length > TEXT_LIMIT ? `${value.slice(0, TEXT_LIMIT).trimEnd()}…` : value

/** '본문: 접수기간 …', 'OCR(추정): …', '포털 모집 기간: …' 같은 근거에서 위치를 읽는다. */
export function toLocation(basis: string): InfoLocation | undefined {
  if (basis.startsWith('포털')) return 'portal'
  if (basis.startsWith('OCR')) return 'image'
  if (basis.startsWith('본문')) return 'body'
  if (basis.startsWith('제목')) return 'title'
  return undefined
}

/**
 * 포털 '모집 대상'은 학년과 학과 수십 개를 나열한 문구라 나눈 값으로 다시 쓴다.
 * 학년·학과 칸이 비어 있으면 포털 기준 전체 학년, 공통학과다.
 */
function portalTarget(row: Row): string {
  const grades = split(row['대상 학년'], ',')
  const names = split(row['대상 학과'], '|')
  const gradeText =
    grades.length && grades.length < ALL_GRADES.length ? `${grades.join('·')}학년` : '전체 학년'
  return `${gradeText}, ${names.length ? names.join(', ') : '공통학과'}`
}

function toTarget(row: Row): InfoItem {
  const text = row['년도/학기'] ? portalTarget(row) : row['대상'].trim()
  if (!text) return { status: 'unverified' }
  const age = row['대상 나이'] ? `${row['대상 나이']}세` : ''
  const detail = [row['대상 신분'], age].filter(Boolean).join(' · ')
  return {
    status: 'provided',
    value: clip(text),
    ...(detail && { detail }),
    location: toLocation(row['대상 근거']),
  }
}

function toPeriod(row: Row): Notice['info']['period'] {
  const at = row['모집마감일']
  const start = row['모집시작일'] || undefined
  if (!at) return { status: 'unverified', deadline: { kind: 'none' } }

  const reasons = split(row['확인 필요'], '|')
  const basis = row['마감일 근거']
  return {
    status: 'provided',
    location: toLocation(basis),
    ...(reasons.length > 0 && { detail: clip(basis) }),
    ...(start && { start }),
    deadline: reasons.length ? { kind: 'uncertain', at, reasons } : { kind: 'date', at },
  }
}

function toRestriction(row: Row): Notice['restriction'] {
  const grades = split(row['대상 학년'], ',').map(Number)
  const names = split(row['대상 학과'], '|')
  const colleges = names.filter((n) => n.endsWith('대학'))
  const departments = names.filter((n) => !n.endsWith('대학'))
  const gradeLimited = grades.length > 0 && grades.length < ALL_GRADES.length

  if (!gradeLimited && names.length === 0) return undefined
  const nameText =
    names.length > NAME_LIMIT
      ? `${names.slice(0, NAME_LIMIT).join(', ')} 외 ${names.length - NAME_LIMIT}곳`
      : names.join(', ')
  const text = [gradeLimited ? `${grades.join('·')}학년` : '', nameText].filter(Boolean).join(' · ')
  return {
    ...(gradeLimited && { grades }),
    ...(departments.length > 0 && { departments }),
    ...(colleges.length > 0 && { colleges }),
    text,
  }
}

function toPortal(row: Row): Notice['portal'] {
  if (!row['년도/학기']) return undefined
  const entries = {
    term: row['년도/학기'],
    section: row['분반'],
    capacity: row['모집 정원'],
    current: row['현재 인원'],
    minimum: row['최소 인원'],
    points: row['비교과 포인트'],
    kind: row['프로그램 구분'],
    completion: row['이수 구분'],
  }
  return Object.fromEntries(Object.entries(entries).filter(([, v]) => v))
}

function toAttachments(value: string): Notice['attachments'] {
  if (!value) return undefined
  const list = (JSON.parse(value) as { name: string; url: string | null }[])
    .filter((a) => a.url)
    .map((a) => ({ name: a.name, url: a.url as string }))
  return list.length ? list : undefined
}

export function toNotice(row: Row): Notice {
  const operation = {
    ...(row['운영시작일'] && { start: row['운영시작일'] }),
    ...(row['운영종료일'] && { end: row['운영종료일'] }),
    ...(row['운영 시간/횟수'] && { time: row['운영 시간/횟수'] }),
  }
  const otherUrls = split(row['관련 url'] ?? '', '|')
  const categories = split(row['분야'] ?? '', '|')

  const notice: Notice = {
    id: row['id'],
    title: row['제목'].trim(),
    categories,
    postedAt: row['게시일'] || null,
    source: { name: SOURCE_NAME[row['출처']] ?? row['출처'], url: row['url'] },
    scope: SCOPE[row['대상 범위']] ?? null,
    info: { target: toTarget(row), period: toPeriod(row) },
  }

  const restriction = toRestriction(row)
  const portal = toPortal(row)
  const attachments = toAttachments(row['첨부파일'])
  if (otherUrls.length) notice.otherUrls = otherUrls
  if (row['시리즈 id']) notice.seriesId = row['시리즈 id']
  if (restriction) notice.restriction = restriction
  if (Object.keys(operation).length) notice.operation = operation
  if (row['문의']) notice.contact = clip(row['문의'].trim())
  if (portal) notice.portal = portal
  if (attachments) notice.attachments = attachments
  return notice
}

export function toNoticeData(rows: Row[]): NoticeData {
  const collectedAt = rows
    .map((r) => r['수집시각'])
    .filter(Boolean)
    .sort()
    .at(-1)
  return {
    collectedAt: (collectedAt ?? '').replace(' ', 'T'),
    notices: rows.map(toNotice),
  }
}
