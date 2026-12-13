import { useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import ProfileForm from '../components/profile/ProfileForm'
import Button from '../components/ui/Button'
import { selectProfile, useProfileStore } from '../stores/profileStore'

export default function ProfilePage() {
  const saved = useProfileStore(useShallow(selectProfile))
  const setProfile = useProfileStore((s) => s.setProfile)
  const reset = useProfileStore((s) => s.reset)
  const [draft, setDraft] = useState(saved)
  const [message, setMessage] = useState('')

  const save = () => {
    setProfile(draft)
    setMessage('저장했습니다.')
  }

  const clear = () => {
    if (!window.confirm('저장한 내 조건과 알림 설정을 지울까요?')) return
    reset()
    setDraft({ department: null, grade: null, semester: null, keywords: [] })
    setMessage('저장한 정보를 지웠습니다.')
  }

  const change = (value: typeof draft) => {
    setDraft(value)
    setMessage('')
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-heading font-bold">내 조건</h1>
        <p className="mt-1 text-body text-text-sub">로그인 없이 이 브라우저에만 저장됩니다.</p>
      </div>
      <ProfileForm value={draft} onChange={change} />
      <div className="flex flex-col gap-2">
        <Button full onClick={save}>
          저장
        </Button>
        <Button full variant="secondary" onClick={clear}>
          저장한 정보 지우기
        </Button>
        <p role="status" className="min-h-5 text-center text-caption text-text-sub">
          {message}
        </p>
      </div>
    </div>
  )
}
