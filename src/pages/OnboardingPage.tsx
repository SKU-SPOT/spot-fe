import { useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useNavigate } from 'react-router'
import ProfileForm from '../components/profile/ProfileForm'
import Button from '../components/ui/Button'
import { selectProfile, useProfileStore } from '../stores/profileStore'

export default function OnboardingPage() {
  const navigate = useNavigate()
  const saved = useProfileStore(useShallow(selectProfile))
  const setProfile = useProfileStore((s) => s.setProfile)
  const finishOnboarding = useProfileStore((s) => s.finishOnboarding)
  const [draft, setDraft] = useState(saved)

  const start = () => {
    setProfile(draft)
    finishOnboarding()
    navigate('/', { replace: true })
  }

  const skip = () => {
    finishOnboarding()
    navigate('/', { replace: true })
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-heading font-bold">어떤 공지를 먼저 볼까요?</h1>
        <p className="mt-1 text-body text-text-sub">로그인 없이 이 브라우저에만 저장됩니다.</p>
      </div>
      <ProfileForm value={draft} onChange={setDraft} />
      <div className="flex flex-col gap-2">
        <Button full onClick={start}>
          공지 보기
        </Button>
        <Button full variant="secondary" onClick={skip}>
          건너뛰기
        </Button>
      </div>
    </div>
  )
}
