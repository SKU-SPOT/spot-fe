import { beforeEach, describe, expect, it } from 'vitest'
import { migrateProfile, selectProfile, useProfileStore } from './profileStore'

describe('useProfileStore', () => {
  beforeEach(() => useProfileStore.getState().reset())

  it('키워드를 눌러서 추가하고 다시 누르면 뺀다', () => {
    const { toggleKeyword } = useProfileStore.getState()
    toggleKeyword('봉사')
    toggleKeyword('공모전')
    expect(useProfileStore.getState().keywords).toEqual(['봉사', '공모전'])
    toggleKeyword('봉사')
    expect(useProfileStore.getState().keywords).toEqual(['공모전'])
  })

  it('알림 설정은 바꾼 항목만 덮어쓴다', () => {
    useProfileStore.getState().setAlerts({ push: true })
    expect(useProfileStore.getState().alerts).toEqual({
      push: true,
      newNotice: true,
      deadline3: true,
      deadline1: true,
    })
  })

  it('저장한 정보 지우기는 처음 상태로 돌린다', () => {
    const s = useProfileStore.getState()
    s.setProfile({ department: '소프트웨어학과', grade: 2, semester: 2 })
    s.finishOnboarding()
    s.reset()
    const after = useProfileStore.getState()
    expect(selectProfile(after)).toEqual({
      department: null,
      grade: null,
      semester: null,
      keywords: [],
    })
    expect(after.onboarded).toBe(false)
  })

  it('이전 버전에 저장된 없어진 키워드는 지운다', () => {
    expect(migrateProfile({ keywords: ['장학금', '취업·진로', '근로·현장실습'] }, 1)).toEqual({
      keywords: ['취업·진로'],
    })
  })

  it('옛 관심 분야를 분석 분야 이름으로 옮긴다', () => {
    const old = ['자격증·어학', '학습·독서', 'AI·창업', '봉사', '공모전', 'FYP', '취업·진로']
    expect(migrateProfile({ keywords: old }, 2)).toEqual({
      keywords: ['학습·자격', 'IT·AI·데이터', '경영·경제·창업', '사회·봉사·글로벌', '취업·진로'],
    })
    expect(migrateProfile({ keywords: ['IT·AI·데이터'] }, 3)).toEqual({
      keywords: ['IT·AI·데이터'],
    })
  })
})
