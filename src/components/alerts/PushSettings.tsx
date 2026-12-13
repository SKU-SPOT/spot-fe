import { useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { usePushPermission } from '../../hooks/usePushPermission'
import { needsInstallForPush } from '../../lib/platform'
import { hasPushServer, sendTestPush } from '../../lib/push'
import { ALERT_LABEL } from '../../constants/alerts'
import { useProfileStore } from '../../stores/profileStore'
import Button from '../ui/Button'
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

function KindChips() {
  const alerts = useProfileStore(useShallow((s) => s.alerts))
  const setAlerts = useProfileStore((s) => s.setAlerts)
  return (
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
  )
}

/** 푸시를 받을 서버가 없을 때. 알림 종류만 골라 아래 목록에 반영한다. */
function KindSettings() {
  return (
    <section className="flex flex-col gap-3.5 rounded-lg border border-line p-4">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-body font-medium">받을 알림</h2>
        <p className="text-caption text-text-sub">
          푸시 알림은 준비 중입니다. 아래 목록에서 확인해 주세요.
        </p>
      </div>
      <KindChips />
    </section>
  )
}

const TEST_TEXT = {
  idle: '',
  sending: '보내는 중',
  sent: '시험 알림을 보냈습니다. 잠시 뒤 도착합니다.',
  failed: '보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.',
} as const

/** 푸시가 켜진 기기에서 알림이 실제로 오는지 확인한다. */
function TestPushButton() {
  const [state, setState] = useState<keyof typeof TEST_TEXT>('idle')
  const send = async () => {
    setState('sending')
    try {
      setState((await sendTestPush()) ? 'sent' : 'failed')
    } catch {
      setState('failed')
    }
  }
  return (
    <div className="flex flex-col items-start gap-1.5">
      <Button variant="secondary" onClick={send} disabled={state === 'sending'}>
        시험 알림 보내기
      </Button>
      {state !== 'idle' && (
        <p role="status" className="text-caption text-text-sub">
          {TEST_TEXT[state]}
        </p>
      )}
    </div>
  )
}

function PushToggle() {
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
        <KindChips />
      )}

      {on && <TestPushButton />}

      {sheet === 'permission' && <PermissionSheet onAllow={allow} onClose={() => setSheet(null)} />}
      {sheet === 'install' && <InstallSheet onClose={() => setSheet(null)} />}
    </section>
  )
}

/** 서버가 설정되어 있으면 푸시 켜기, 없으면 알림 종류만 고른다. */
export default function PushSettings() {
  return hasPushServer() ? <PushToggle /> : <KindSettings />
}
