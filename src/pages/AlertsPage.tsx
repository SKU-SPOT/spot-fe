import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import AlertRow from '../components/alerts/AlertRow'
import PushSettings from '../components/alerts/PushSettings'
import { getNow } from '../data/now'
import { useNotices } from '../data/queries'
import { buildAlerts, type AlertItem } from '../rules/alerts'
import { formatDate, toDateKey } from '../rules/date'
import { hasCategories } from '../rules/match'
import { selectProfile, useProfileStore } from '../stores/profileStore'

function groupByDate(items: AlertItem[]) {
  const groups = new Map<string, AlertItem[]>()
  for (const item of items) groups.set(item.date, [...(groups.get(item.date) ?? []), item])
  return [...groups.entries()]
}

export default function AlertsPage() {
  const profile = useProfileStore(useShallow(selectProfile))
  const alerts = useProfileStore(useShallow((s) => s.alerts))
  const { data, isPending, isError } = useNotices()
  const now = getNow()
  const today = toDateKey(now)

  const list = data ? buildAlerts(data.notices, profile, alerts, now) : []
  const classified = data ? hasCategories(data.notices) : false

  let content
  if (isPending) content = <div aria-busy="true" className="h-40 rounded bg-fill" />
  else if (isError) content = <p className="text-body">알림을 불러오지 못했습니다.</p>
  else if (classified && profile.keywords.length === 0) {
    content = (
      <div className="flex flex-col items-start gap-3">
        <p className="text-body">관심 키워드를 고르면 맞는 공지의 알림을 볼 수 있습니다.</p>
        <Link
          to="/profile"
          className="inline-flex h-12 items-center rounded-md bg-primary px-[18px] text-body font-medium text-text-inverse"
        >
          키워드 고르기
        </Link>
      </div>
    )
  } else if (list.length === 0) {
    content = <p className="text-body text-text-sub">최근 7일 동안 받은 알림이 없습니다.</p>
  } else {
    content = groupByDate(list).map(([date, items]) => (
      <section key={date}>
        <h3 className="pt-2 text-caption text-text-sub">
          {date === today ? '오늘' : formatDate(date)}
        </h3>
        <ul>
          {items.map((a) => (
            <li key={a.id}>
              <AlertRow alert={a} />
            </li>
          ))}
        </ul>
      </section>
    ))
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-heading font-bold">알림</h1>
      <PushSettings />
      <div className="flex flex-col gap-1">
        <h2 className="text-section font-bold">최근 7일</h2>
        {data && !classified && (
          <p className="text-caption text-text-sub">
            공지 분야 분류 전이라 학과·학년 조건에 맞는 공지로 알림을 만듭니다.
          </p>
        )}
      </div>
      {content}
    </div>
  )
}
