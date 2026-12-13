import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import NoticeListSkeleton from '../components/notice/NoticeListSkeleton'
import NoticeSection from '../components/notice/NoticeSection'
import NoticeToolbar from '../components/notice/NoticeToolbar'
import Button from '../components/ui/Button'
import { getNow } from '../data/now'
import { useMeta, useNoticeList, useRecommendedNotices } from '../data/queries'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useNoticeFilters } from '../hooks/useNoticeFilters'
import { formatDate } from '../rules/date'
import { isFiltering } from '../rules/filter'
import { selectProfile, useProfileStore } from '../stores/profileStore'

function LoadError({ onRetry, retrying }: { onRetry: () => void; retrying: boolean }) {
  return (
    <div className="flex flex-col items-start gap-3.5 py-8">
      <p className="text-body font-medium">공지를 불러오지 못했습니다.</p>
      <p className="text-caption text-text-sub">인터넷 연결을 확인하고 다시 시도해 주세요.</p>
      <Button variant="secondary" onClick={onRetry} disabled={retrying}>
        다시 시도
      </Button>
    </div>
  )
}

export default function NoticeListPage() {
  const meta = useMeta()
  const profile = useProfileStore(useShallow(selectProfile))
  const { filters, update, clear } = useNoticeFilters()
  const now = getNow()

  // 검색어는 입력이 멈춘 뒤에 요청한다.
  const query = useDebouncedValue(filters.query)
  const requested = { ...filters, query }

  const classified = meta.data?.classified ?? false
  const filtering = isFiltering(filters)
  const hasKeywords = profile.keywords.length > 0
  const showRecommended = !filtering && classified && hasKeywords

  const list = useNoticeList(requested, profile, meta.isFetched && !showRecommended)
  const recommended = useRecommendedNotices(profile, meta.isFetched && showRecommended)
  const active = showRecommended ? recommended : list

  const toolbar = <NoticeToolbar filters={filters} onChange={update} showCategories={classified} />

  if (meta.isPending || active.isPending) {
    return (
      <div className="flex flex-col gap-4">
        {toolbar}
        <NoticeListSkeleton />
      </div>
    )
  }

  if (active.isError) {
    return (
      <div className="flex flex-col gap-4">
        {toolbar}
        <LoadError onRetry={() => active.refetch()} retrying={active.isRefetching} />
      </div>
    )
  }

  const listPages = list.data?.pages ?? []
  const listItems = listPages.flatMap((p) => p.items)
  const listTotal = listPages[0]?.total ?? 0

  const recPages = recommended.data?.pages ?? []
  const mine = recPages[0]?.mine ?? []
  const others = recPages.flatMap((p) => p.others.items)
  const othersTotal = recPages[0]?.others.total ?? 0

  const total = showRecommended ? mine.length + othersTotal : listTotal
  const collectedAt = meta.data?.collectedAt

  const more = {
    onMore: () => active.fetchNextPage(),
    loadingMore: active.isFetchingNextPage,
  }
  const allNotices = (
    <NoticeSection title="전체 공지" notices={listItems} now={now} total={listTotal} {...more} />
  )

  return (
    <div className="flex flex-col gap-4">
      {toolbar}
      <div className="flex flex-col gap-1">
        <p className="text-caption text-text-sub">
          {total}건{collectedAt && ` · ${formatDate(collectedAt)} 수집`}
        </p>
        {!classified && (
          <p className="text-caption text-text-sub">
            공지 분야 분류가 준비되면 관심 키워드 공지를 먼저 보여 드립니다.
          </p>
        )}
      </div>

      {filtering ? (
        listTotal > 0 ? (
          allNotices
        ) : (
          <div className="flex flex-col items-start gap-3.5 py-8">
            <p className="text-body">조건에 맞는 공지가 없습니다.</p>
            <Button variant="secondary" onClick={clear}>
              조건 지우기
            </Button>
          </div>
        )
      ) : showRecommended ? (
        <>
          <NoticeSection title="내 키워드 공지" notices={mine} now={now} />
          <NoticeSection
            title="다른 공지"
            notices={others}
            now={now}
            total={othersTotal}
            {...more}
          />
        </>
      ) : classified ? (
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
          {allNotices}
        </>
      ) : (
        allNotices
      )}
    </div>
  )
}
