import type { InfoItem, InfoLocation } from '../types/notice'

const STATUS_TEXT = {
  missing: '원문에 안내 없음',
  notApplicable: '해당 없음',
  unverified: '확인 필요',
} as const

const LOCATION_TEXT: Record<InfoLocation, string> = {
  list: '공지 제목에서 확인',
  body: '본문에서 확인',
  image: '포스터 이미지에서 확인',
  attachment: '첨부파일에서 확인',
}

/** 화면에 보여 줄 값. 제공 상태가 아니면 상태 문구를 돌려준다. */
export function getInfoText(item: InfoItem): string {
  if (item.status === 'provided') return item.value ?? ''
  return STATUS_TEXT[item.status]
}

export function getLocationText(item: InfoItem): string | null {
  if (item.status !== 'provided' || !item.location) return null
  return LOCATION_TEXT[item.location]
}

/** 상세 화면에서 행을 숨길지. 해당 없음만 숨긴다. */
export function isHidden(item: InfoItem): boolean {
  return item.status === 'notApplicable'
}
