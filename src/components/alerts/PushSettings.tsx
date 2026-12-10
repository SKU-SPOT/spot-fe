import { useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { usePushPermission } from '../../hooks/usePushPermission'
import { needsInstallForPush } from '../../lib/platform'
import { ALERT_LABEL } from '../../rules/alerts'
import { useProfileStore } from '../../stores/profileStore'
import Chip from '../ui/Chip'
import Switch from '../ui/Switch'
import InstallSheet from './InstallSheet'
import PermissionSheet from './PermissionSheet'

const KINDS = ['newNotice', 'deadline3', 'deadline1'] as const
const KIND_LABEL = {
  newNotice: ALERT_LABEL.new,
  deadline3: ALERT_LABEL.deadline3,
  deadline1: ALERT_LABEL.deadline1,
}

export default function PushSettings() {
  const alerts = useProfileStore(useShallow((s) => s.alerts))
  const setAlerts = useProfileStore((s) => s.setAlerts)
  const { permission, request } = usePushPermission()
  const [sheet, setSheet] = useState<'permission' | 'install' | null>(null)

  const denied = permission === 'denied'
  const unsupported = permission === 'unsupported' && !needsInstallForPush()
  const on = alerts.push && permission === 'granted'

  const toggle = (next: boolean) => {
    if (!next) return setAlerts({ push: false })
    if (needsInstallForPush()) return setSheet('install')
    if (permission === 'granted') return setAlerts({ push: true })
    setSheet('permission')
  }

  const allow = async () => {
    setSheet(null)
    const result = await request()
    setAlerts({ push: result === 'granted' })
  }

  const description = denied
    ? '브라우저에서 알림이 차단되어 있습니다.'
    : unsupported
      ? '이 브라우저는 알림을 지원하지 않습니다.'
      : '로그인 없이 이 브라우저로 받습니다.'

  return (
    <section className="flex flex-col gap-3.5 rounded-lg border border-line p-4">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 flex-col gap-0.5">
          <h2 className="text-body font-medium">푸시 알림</h2>
          <p className="text-caption text-text-sub">{description}</p>
        </div>
        <Switch label="푸시 알림" checked={on} onChange={toggle} disabled={denied || unsupported} />
      </div>

      {denied ? (
        <p className="rounded-md bg-fill p-4 text-body">
          브라우저 설정에서 SPOT의 알림을 허용으로 바꾼 뒤 다시 켜 주세요. 아래 알림 목록은 계속 볼
          수 있습니다.
        </p>
      ) : (
        <div role="group" aria-label="받을 알림" className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <Chip
              key={k}
              label={KIND_LABEL[k]}
              selected={alerts[k]}
              onClick={() => setAlerts({ [k]: !alerts[k] })}
            />
          ))}
        </div>
      )}

      {sheet === 'permission' && <PermissionSheet onAllow={allow} onClose={() => setSheet(null)} />}
      {sheet === 'install' && <InstallSheet onClose={() => setSheet(null)} />}
    </section>
  )
}
