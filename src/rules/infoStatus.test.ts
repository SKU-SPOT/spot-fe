import { describe, expect, it } from 'vitest'
import { getInfoText, getLocationText, isHidden } from './infoStatus'

describe('getInfoText', () => {
  it('네 가지 상태를 서로 다른 문구로 보여 준다', () => {
    const texts = [
      getInfoText({ status: 'provided', value: '본교 재학생' }),
      getInfoText({ status: 'missing' }),
      getInfoText({ status: 'notApplicable' }),
      getInfoText({ status: 'unverified' }),
    ]
    expect(texts).toEqual(['본교 재학생', '원문에 안내 없음', '해당 없음', '확인 필요'])
    expect(new Set(texts).size).toBe(4)
  })
})

describe('getLocationText', () => {
  it('제공된 값만 확인 위치를 보여 준다', () => {
    expect(getLocationText({ status: 'provided', value: 'x', location: 'image' })).toBe(
      '포스터 이미지에서 확인',
    )
    expect(getLocationText({ status: 'unverified', location: 'attachment' })).toBeNull()
  })
})

describe('isHidden', () => {
  it('해당 없음만 숨긴다', () => {
    expect(isHidden({ status: 'notApplicable' })).toBe(true)
    expect(isHidden({ status: 'missing' })).toBe(false)
    expect(isHidden({ status: 'unverified' })).toBe(false)
  })
})
