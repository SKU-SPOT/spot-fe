import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import NoticeListSkeleton from '../components/notice/NoticeListSkeleton'
import NoticeSection from '../components/notice/NoticeSection'
import NoticeToolbar from '../components/notice/NoticeToolbar'
import Button from '../components/ui/Button'
import { getNow } from '../data/now'
import { useMeta, useNotices } from '../data/queries'
import { formatDate } from '../rules/date'
import { useNoticeFilters } from '../hooks/useNoticeFilters'
import { applyFilters, isFiltering } from '../rules/filter'
import { hasCategories, splitByProfile } from '../rules/match'
import { selectProfile, useProfileStore } from '../stores/profileStore'

export default function NoticeListPage() {
  const { data, isPending, isError, refetch, isRefetching } = useNotices()
  const meta = useMeta().data
  const profile = useProfileStore(useShallow(selectProfile))
  const { filters, update, clear } = useNoticeFilters()
  const now = getNow()

  const classified = data ? hasCategories(data.notices) : false
  const toolbar = <NoticeToolbar filters={filters} onChange={update} showCategories={classified} />

  if (isPending) {
    return (
      <div className="flex flex-col gap-4">
        {toolbar}
        <NoticeListSkeleton />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-4">
        {toolbar}
        <div className="flex flex-col items-start gap-3.5 py-8">
          <p className="text-body font-medium">공지를 불러오지 못했습니다.</p>
          <p className="text-caption text-text-sub">인터넷 연결을 확인하고 다시 시도해 주세요.</p>
          <Button variant="secondary" onClick={() => refetch()} disabled={isRefetching}>
            다시 시도
          </Button>
        </div>
      </div>
    )
  }

  const visible = applyFilters(data.notices, filters, profile, now)
  const filtering = isFiltering(filters)
  const hasKeywords = profile.keywords.length > 0
  const { mine, others } = splitByProfile(visible, profile)

  return (
    <div className="flex flex-col gap-4">
      {toolbar}
      <div className="flex flex-col gap-1">
        <p className="text-caption text-text-sub">
          {visible.length}건 · {formatDate(meta?.collectedAt ?? data.collectedAt)} 수집
        </p>
        {!classified && (
          <p className="text-caption text-text-sub">
            공지 분야 분류가 준비되면 관심 키워드 공지를 먼저 보여 드립니다.
          </p>
        )}
      </div>

      {filtering ? (
        visible.length > 0 ? (
          <NoticeSection title="전체 공지" notices={visible} profile={profile} now={now} />
        ) : (
          <div className="flex flex-col items-start gap-3.5 py-8">
            <p className="text-body">조건에 맞는 공지가 없습니다.</p>
            <Button variant="secondary" onClick={clear}>
              조건 지우기
            </Button>
          </div>
        )
      ) : !classified ? (
        <NoticeSection title="전체 공지" notices={visible} profile={profile} now={now} />
      ) : hasKeywords ? (
        <>
          <NoticeSection title="내 키워드 공지" notices={mine} profile={profile} now={now} />
          <NoticeSection title="다른 공지" notices={others} profile={profile} now={now} />
        </>
      ) : (
        <>
          <div className="flex flex-col items-start gap-2.5 rounded-lg bg-fill p-4">
            <p className="text-body font-medium">관심 키워드를 골라 보세요</p>
            <p className="text-caption text-text-sub">
              고른 키워드의 공지를 먼저 보여 드립니다. 지금은 전체 공지를 마감순으로 보여 줍니다.
            </p>
            <Link
              to="/profile"
              className="mt-1 inline-flex h-12 items-center rounded-md bg-primary px-[18px] text-body font-medium text-text-inverse"
            >
              키워드 고르기
            </Link>
          </div>
          <NoticeSection title="전체 공지" notices={visible} profile={profile} now={now} />
        </>
      )}
    </div>
  )
}
