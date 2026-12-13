import { useState } from 'react'
import type { NoticeItem } from '../../api/types'
import SectionTitle from '../ui/SectionTitle'
import NoticeCard from './NoticeCard'

const PAGE = 5

type Props = {
  title: string
  notices: NoticeItem[]
  now: Date
  /** 서버에서 페이지로 받는 목록이면 전체 건수와 다음 페이지 불러오기를 넘긴다. */
  total?: number
  onMore?: () => void
  loadingMore?: boolean
}

export default function NoticeSection({ title, notices, now, total, onMore, loadingMore }: Props) {
  const [expanded, setExpanded] = useState(false)
  // 서버 페이지 목록은 받은 만큼 다 보여 주고, 한 번에 받은 목록은 5건씩 접어 둔다.
  const shown = onMore || expanded ? notices : notices.slice(0, PAGE)
  const count = total ?? notices.length
  const rest = count - shown.length

  return (
    <section>
      <SectionTitle title={title} count={count} />
      <ul>
        {shown.map((notice) => (
          <li key={notice.id}>
            <NoticeCard notice={notice} now={now} />
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <button
          type="button"
          onClick={() => (onMore ? onMore() : setExpanded(true))}
          disabled={loadingMore}
          className="w-full py-4 text-body text-text disabled:text-text-sub"
        >
          {loadingMore ? '불러오는 중' : `${rest}건 더 보기`}
        </button>
      )}
    </section>
  )
}
