import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useProfileStore } from '../stores/profileStore'

/** 첫 방문이면 공지 목록 대신 첫 방문 화면으로 보낸다. */
export default function OnboardingGate({ children }: { children: ReactNode }) {
  const onboarded = useProfileStore((s) => s.onboarded)
  if (!onboarded) return <Navigate to="/welcome" replace />
  return children
}
