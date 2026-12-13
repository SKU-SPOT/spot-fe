import { describe, expect, it } from 'vitest'
import { toRecentAlertParams } from './alerts'
import { toQuery } from './client'

describe('toRecentAlertParams', () => {
  const profile = { department: null, grade: 2, semester: null, keywords: [] }

  it('켜진 종류는 보내지 않는다', () => {
    const all = { newNotice: true, deadline3: true, deadline1: true }
    expect(toQuery(toRecentAlertParams(profile, all))).toBe('?grade=2')
  })

  it('끈 종류만 false로 보낸다', () => {
    const some = { newNotice: false, deadline3: true, deadline1: false }
    expect(toQuery(toRecentAlertParams(profile, some))).toBe(
      '?grade=2&newNotice=false&deadline1=false',
    )
  })
})
