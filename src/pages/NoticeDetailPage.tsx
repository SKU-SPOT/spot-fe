import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import ApplicationInfo from '../components/notice/ApplicationInfo'
import CategoryLine from '../components/notice/CategoryLine'
import DeadlineBadge from '../components/notice/DeadlineBadge'
import ExternalLink from '../components/notice/ExternalLink'
import NoticeCard from '../components/notice/NoticeCard'
import ProgramInfo from '../components/notice/ProgramInfo'
import SectionTitle from '../components/ui/SectionTitle'
import { getNow } from '../data/now'
import { useNotices } from '../data/queries'
import { getDeadlineView } from '../rules/deadline'
import { isRestricted } from '../rules/match'
import { selectProfile, useProfileStore } from '../stores/profileStore'

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

const formatPosted = (date: string) => {
  const [, m, d] = date.split('-').map(Number)
  return `${m}.${d} 게시`
}

export default function NoticeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const profile = useProfileStore(useShallow(selectProfile))
  const { data, isPending, isError } = useNotices()
  const now = getNow()

  // 목록에서 들어왔으면 필터를 유지한 채 돌아가고, 링크로 바로 들어왔으면 목록으로 간다.
  const back = () => (location.key === 'default' ? navigate('/') : navigate(-1))

  const backButton = (
    <button type="button" onClick={back} className="self-start text-body text-text-sub">
      ← 목록
    </button>
  )

  if (isPending) {
    return (
      <div aria-busy="true" className="flex flex-col gap-4">
        {backButton}
        <div className="h-7 w-3/4 rounded bg-fill" />
        <div className="h-40 rounded bg-fill" />
      </div>
    )
  }

  const notice = data?.notices.find((n) => n.id === id)

  if (isError || !notice) {
    return (
      <div className="flex flex-col items-start gap-4">
        {backButton}
        <p className="text-body font-medium">
          {isError ? '공지를 불러오지 못했습니다.' : '공지를 찾을 수 없습니다.'}
        </p>
        <Link to="/" className="text-primary underline">
          공지 목록으로
        </Link>
      </div>
    )
  }

  const related = notice.seriesId
    ? data.notices.filter((n) => n.seriesId === notice.seriesId && n.id !== notice.id)
    : []

  return (
    <article className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        {backButton}
        <div className="flex items-start justify-between gap-3">
          <CategoryLine notice={notice} />
          <DeadlineBadge view={getDeadlineView(notice.info.period, now)} />
        </div>
        <h1 className="text-heading font-bold">{notice.title}</h1>
        <div className="flex flex-col gap-1">
          {notice.postedAt && (
            <p className="text-caption text-text-sub">{formatPosted(notice.postedAt)}</p>
          )}
          <ExternalLink href={notice.source.url}>
            <span className="break-all">{displayUrl(notice.source.url)}</span>
          </ExternalLink>
        </div>
        {isRestricted(notice, profile) && notice.restriction && (
          <p className="self-start rounded-sm border border-line-strong px-1.5 text-caption">
            대상 제한 {notice.restriction.text}
          </p>
        )}
      </div>

      <ApplicationInfo notice={notice} now={now} />

      <div className="flex flex-col gap-2">
        <p className="rounded-lg bg-fill p-4 text-body">
          신청 방법과 혜택은 원본 공지에서 확인해 주세요.
        </p>
        <ExternalLink href={notice.source.url} variant="primary">
          원본 공지 보기
        </ExternalLink>
        {notice.otherUrls?.map((url) => (
          <ExternalLink key={url} href={url} variant="secondary">
            같은 내용의 다른 게시물
          </ExternalLink>
        ))}
      </div>

      <ProgramInfo notice={notice} />

      {notice.attachments && (
        <section>
          <SectionTitle title="첨부파일" count={notice.attachments.length} />
          <ul>
            {notice.attachments.map((file) => (
              <li key={file.url} className="border-b border-line py-3.5">
                <ExternalLink href={file.url}>
                  <span className="break-all">{file.name}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <SectionTitle title="다른 회차" count={related.length} />
          <ul>
            {related.map((n) => (
              <li key={n.id}>
                <NoticeCard notice={n} now={now} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
