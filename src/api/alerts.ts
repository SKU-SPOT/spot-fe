import type { AlertSettings } from '../stores/profileStore'
import type { Profile } from '../types/profile'
import { apiGet } from './client'
import type { RecentAlert } from './types'

type Settings = Pick<AlertSettings, 'newNotice' | 'deadline3' | 'deadline1'>

/** 서버 기본값이 모두 켜짐이라 끈 종류만 보낸다. */
export function toRecentAlertParams(profile: Profile, settings: Settings) {
  return {
    department: profile.department,
    grade: profile.grade,
    keywords: profile.keywords,
    newNotice: settings.newNotice ? null : false,
    deadline3: settings.deadline3 ? null : false,
    deadline1: settings.deadline1 ? null : false,
  }
}

export const fetchRecentAlerts = (profile: Profile, settings: Settings) =>
  apiGet<{ items: RecentAlert[] }>('/alerts/recent', toRecentAlertParams(profile, settings))
