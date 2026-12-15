import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { KEYWORDS } from '../constants/options'
import type { Profile } from '../types/profile'

export type AlertSettings = {
  push: boolean
  newNotice: boolean
  deadline3: boolean
  deadline1: boolean
}

type ProfileState = Profile & {
  /** 첫 방문 화면을 지나갔는지 (저장했거나 건너뛰었거나) */
  onboarded: boolean
  alerts: AlertSettings
  setProfile: (profile: Partial<Profile>) => void
  toggleKeyword: (keyword: string) => void
  setAlerts: (alerts: Partial<AlertSettings>) => void
  finishOnboarding: () => void
  reset: () => void
}

const initialProfile: Profile = {
  department: null,
  grade: null,
  semester: null,
  keywords: [],
}

const initialAlerts: AlertSettings = {
  push: false,
  newNotice: true,
  deadline3: true,
  deadline1: true,
}

const known = new Set<string>(KEYWORDS)

/**
 * 3에서 관심 분야를 분석 분야 이름으로 바꿨다. 옛 이름은 가장 가까운 분야로 옮기고,
 * 공모전·FYP처럼 분야가 아닌 활동 유형은 맞는 분야가 없어 지운다.
 */
const RENAMED: Record<string, string[]> = {
  '자격증·어학': ['학습·자격'],
  '학습·독서': ['학습·자격'],
  '상담·심리': ['상담·심리·건강'],
  봉사: ['사회·봉사·글로벌'],
  '해외 연수': ['사회·봉사·글로벌'],
  'AI·창업': ['IT·AI·데이터', '경영·경제·창업'],
}

/** 저장된 값을 지금 버전에 맞춘다. 옛 키워드는 새 이름으로 옮기고, 없는 키워드는 지운다. */
export function migrateProfile(state: unknown, version: number) {
  const s = state as { keywords?: string[] }
  if (version >= 3 || !s.keywords) return s
  const keywords = s.keywords.flatMap((k) => RENAMED[k] ?? [k]).filter((k) => known.has(k))
  return { ...s, keywords: [...new Set(keywords)] }
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      ...initialProfile,
      onboarded: false,
      alerts: initialAlerts,
      setProfile: (profile) => set(profile),
      toggleKeyword: (keyword) =>
        set((state) => ({
          keywords: state.keywords.includes(keyword)
            ? state.keywords.filter((k) => k !== keyword)
            : [...state.keywords, keyword],
        })),
      setAlerts: (alerts) => set((state) => ({ alerts: { ...state.alerts, ...alerts } })),
      finishOnboarding: () => set({ onboarded: true }),
      reset: () => set({ ...initialProfile, onboarded: false, alerts: initialAlerts }),
    }),
    {
      name: 'spot-profile',
      version: 3,
      migrate: migrateProfile,
      partialize: ({ department, grade, semester, keywords, onboarded, alerts }) => ({
        department,
        grade,
        semester,
        keywords,
        onboarded,
        alerts,
      }),
    },
  ),
)

/** 매칭 규칙에 넘길 내 조건만 꺼낸다. */
export const selectProfile = (state: ProfileState): Profile => ({
  department: state.department,
  grade: state.grade,
  semester: state.semester,
  keywords: state.keywords,
})
