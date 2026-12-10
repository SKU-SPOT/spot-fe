import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import ApplicationInfo from '../components/notice/ApplicationInfo'
import CategoryLine from '../components/notice/CategoryLine'
import DeadlineBadge from '../components/notice/DeadlineBadge'
import ExternalLink from '../components/notice/ExternalLink'
import InfoRow from '../components/notice/InfoRow'
import NoticeCard from '../components/notice/NoticeCard'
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

  const notice = data?.find((n) => n.id === id)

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

  const related = (notice.relatedIds ?? [])
    .map((rid) => data.find((n) => n.id === rid))
    .filter((n) => n !== undefined)
  const { program } = notice
  const files = [
    notice.imageCount ? `이미지 ${notice.imageCount}개` : null,
    notice.attachmentCount ? `첨부파일 ${notice.attachmentCount}개` : null,
  ].filter(Boolean)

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
          <p className="text-caption text-text-sub">
            {formatPosted(notice.postedAt)} · {notice.source.name}
          </p>
          <ExternalLink href={notice.source.url}>{displayUrl(notice.source.url)}</ExternalLink>
        </div>
        {isRestricted(notice, profile) && notice.restriction && (
          <p className="self-start rounded-sm border border-line-strong px-1.5 text-caption">
            대상 제한 {notice.restriction.text}
          </p>
        )}
      </div>

      {notice.notes?.map((note) => (
        <p key={note} className="rounded-lg bg-fill p-4 text-body">
          {note}
        </p>
      ))}

      <ApplicationInfo notice={notice} now={now} />

      <div className="flex flex-col gap-2">
        <ExternalLink href={notice.source.url} variant="primary">
          원본 공지 보기
        </ExternalLink>
        {notice.links?.map((link) => (
          <ExternalLink key={link.url} href={link.url} variant="secondary">
            {link.label}
          </ExternalLink>
        ))}
      </div>

      {program && (
        <section>
          <SectionTitle title="프로그램 정보" />
          <dl>
            {program.schedule && (
              <InfoRow label="운영" sub={program.place}>
                {program.schedule}
              </InfoRow>
            )}
            {program.capacity && <InfoRow label="모집 인원">{program.capacity}</InfoRow>}
            {program.contact && <InfoRow label="문의">{program.contact}</InfoRow>}
          </dl>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <SectionTitle title="관련 공지" count={related.length} />
          <ul>
            {related.map((n) => (
              <li key={n.id}>
                <NoticeCard notice={n} now={now} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {files.length > 0 && (
        <p className="text-caption text-text-sub">
          {files.join(', ')}는 원본 공지에서 볼 수 있습니다.
        </p>
      )}
    </article>
  )
}
