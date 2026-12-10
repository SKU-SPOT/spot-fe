import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import NoticeListSkeleton from '../components/notice/NoticeListSkeleton'
import NoticeSection from '../components/notice/NoticeSection'
import Button from '../components/ui/Button'
import { getNow } from '../data/now'
import { useNotices } from '../data/queries'
import { compareByDeadline, isClosed } from '../rules/deadline'
import { splitByProfile } from '../rules/match'
import { selectProfile, useProfileStore } from '../stores/profileStore'

export default function NoticeListPage() {
  const { data, isPending, isError, refetch, isRefetching } = useNotices()
  const profile = useProfileStore(useShallow(selectProfile))
  const now = getNow()

  if (isPending) return <NoticeListSkeleton />

  if (isError) {
    return (
      <div className="flex flex-col items-start gap-3.5 py-8">
        <p className="text-body font-medium">공지를 불러오지 못했습니다.</p>
        <p className="text-caption text-text-sub">인터넷 연결을 확인하고 다시 시도해 주세요.</p>
        <Button variant="secondary" onClick={() => refetch()} disabled={isRefetching}>
          다시 시도
        </Button>
      </div>
    )
  }

  const open = data
    .filter((n) => !isClosed(n.info.period, now))
    .sort((a, b) => compareByDeadline(a.info.period, b.info.period))
  const hasKeywords = profile.keywords.length > 0
  const { mine, others } = splitByProfile(open, profile)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-caption text-text-sub">{open.length}건 · 하루 한 번 갱신</p>

      {hasKeywords ? (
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
          <NoticeSection title="전체 공지" notices={open} profile={profile} now={now} />
        </>
      )}
    </div>
  )
}
