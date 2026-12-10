/**
 * 신청 정보 상태: 제공 / 미제공 / 해당 없음 / 확인하지 못함
 *
 * 수집 데이터의 빈 칸은 '원문에 없음'인지 '못 찾음'인지 구분되지 않으므로
 * 값이 없으면 unverified로 둔다.
 */
export type InfoStatus = 'provided' | 'missing' | 'notApplicable' | 'unverified'

/** 값을 찾은 위치 */
export type InfoLocation = 'title' | 'body' | 'image' | 'portal'

export type InfoItem = {
  status: InfoStatus
  value?: string
  detail?: string
  location?: InfoLocation
}

export type Deadline =
  /** 'YYYY-MM-DD' (한국 시간) */
  | { kind: 'date'; at: string }
  /** 날짜를 찾았지만 수집 데이터에 '확인 필요'가 붙어 그대로 믿기 어려운 경우 */
  | { kind: 'uncertain'; at: string; reasons: readonly string[] }
  /** 마감일을 찾지 못한 경우 */
  | { kind: 'none' }

export type PeriodInfo = InfoItem & {
  start?: string
  deadline: Deadline
}

/** 대상 범위: 서경대 / 서경대+외부 / 외부 */
export type Scope = 'campus' | 'mixed' | 'external'

export type Attachment = {
  name: string
  url: string
}

export type Notice = {
  id: string
  title: string
  /** 분야. 첫 번째가 주 분야. 분류 전에는 빈 배열 */
  categories: string[]
  /** 비교과 포털 공지는 게시일이 없다. */
  postedAt: string | null
  source: {
    name: string
    url: string
  }
  /** 같은 글로 합쳐진 다른 게시물 주소 */
  otherUrls?: string[]
  /** 같은 활동의 다른 회차를 묶는 id */
  seriesId?: string
  scope: Scope | null
  info: {
    target: InfoItem
    period: PeriodInfo
  }
  /** 원문에서 찾은 학년·학과 제한 */
  restriction?: {
    grades?: number[]
    departments?: string[]
    /** 단과대 단위 제한. 학과와 단과대 대응표가 없어 거르는 데 쓰지 않는다. */
    colleges?: string[]
    text: string
  }
  operation?: {
    start?: string
    end?: string
    time?: string
  }
  contact?: string
  /** 비교과 포털 공지에만 있는 값 */
  portal?: {
    term?: string
    section?: string
    capacity?: string
    current?: string
    minimum?: string
    points?: string
    kind?: string
    completion?: string
  }
  attachments?: Attachment[]
}

export type NoticeData = {
  /** 가장 늦은 수집 시각 'YYYY-MM-DDTHH:mm' */
  collectedAt: string
  notices: Notice[]
}
