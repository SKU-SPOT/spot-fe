/** 신청 정보 상태: 제공 / 미제공 / 해당 없음 / 확인하지 못함 */
export type InfoStatus = 'provided' | 'missing' | 'notApplicable' | 'unverified'

/** 학생이 정보를 처음 확인할 수 있는 위치 */
export type InfoLocation = 'list' | 'body' | 'image' | 'attachment'

export type InfoItem = {
  status: InfoStatus
  value?: string
  detail?: string
  location?: InfoLocation
}

export type Deadline =
  /** 원문에 날짜가 있는 경우. 'YYYY-MM-DD' 또는 'YYYY-MM-DDTHH:mm' (한국 시간) */
  | { kind: 'date'; at: string }
  /** 선착순, 상대 기한, 월 단위 일정처럼 날짜를 정할 수 없는 경우. 원문 표현을 그대로 둔다. */
  | { kind: 'unclear'; text: string }
  /** 원문에 기한 안내가 없는 경우 */
  | { kind: 'none' }

export type PeriodInfo = InfoItem & {
  start?: string
  deadline: Deadline
}

/** recruit: 일반 모집 공지, program: 비교과 프로그램 */
export type NoticeType = 'recruit' | 'program'

export type NoticeLink = {
  label: string
  url: string
}

export type Notice = {
  id: string
  type: NoticeType
  title: string
  /** 첫 번째가 주 분야 */
  categories: string[]
  postedAt: string
  source: {
    name: string
    url: string
  }
  info: {
    target: InfoItem
    period: PeriodInfo
    method: InfoItem
    benefit: InfoItem
  }
  /** 원문에 명시된 제한만 넣는다. */
  restriction?: {
    grades?: number[]
    departments?: string[]
    text: string
  }
  program?: {
    schedule?: string
    place?: string
    capacity?: string
    contact?: string
  }
  links?: NoticeLink[]
  notes?: string[]
  relatedIds?: string[]
  imageCount?: number
  attachmentCount?: number
}
