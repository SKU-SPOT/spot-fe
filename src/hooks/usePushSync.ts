import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import {
  deleteRegistration,
  isPushAvailable,
  saveRegistration,
  subscribe,
  unsubscribe,
} from '../lib/push'
import { selectProfile, useProfileStore } from '../stores/profileStore'

/**
 * 푸시 설정과 내 조건이 바뀌면 서버의 구독 정보를 맞춘다.
 * 서버가 없거나 권한이 없으면 아무것도 하지 않는다.
 */
export function usePushSync() {
  const profile = useProfileStore(useShallow(selectProfile))
  const alerts = useProfileStore(useShallow((s) => s.alerts))

  const { push, newNotice, deadline3, deadline1 } = alerts
  const { department, grade, semester } = profile
  const keywords = profile.keywords.join(',')

  useEffect(() => {
    if (!isPushAvailable()) return
    let cancelled = false

    const sync = async () => {
      if (push && Notification.permission === 'granted') {
        const subscription = await subscribe()
        if (cancelled) return
        await saveRegistration({
          subscription: subscription.toJSON(),
          profile: { department, grade, semester, keywords: keywords ? keywords.split(',') : [] },
          alerts: { newNotice, deadline3, deadline1 },
        })
      } else if (!push) {
        const endpoint = await unsubscribe()
        if (endpoint && !cancelled) await deleteRegistration(endpoint)
      }
    }

    // 키워드를 연달아 누를 때 요청이 몰리지 않게 잠깐 기다린다.
    const timer = setTimeout(() => {
      sync().catch((error) => console.warn(error))
    }, 800)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [push, newNotice, deadline3, deadline1, department, grade, semester, keywords])
}
