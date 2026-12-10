import { useState } from 'react'
import { isRestricted } from '../../rules/match'
import type { Notice } from '../../types/notice'
import type { Profile } from '../../types/profile'
import SectionTitle from '../ui/SectionTitle'
import NoticeCard from './NoticeCard'

const PAGE = 5

type Props = {
  title: string
  notices: Notice[]
  profile: Profile
  now: Date
}

export default function NoticeSection({ title, notices, profile, now }: Props) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? notices : notices.slice(0, PAGE)
  const rest = notices.length - shown.length

  return (
    <section>
      <SectionTitle title={title} count={notices.length} />
      <ul>
        {shown.map((notice) => (
          <li key={notice.id}>
            <NoticeCard notice={notice} now={now} restricted={isRestricted(notice, profile)} />
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="w-full py-4 text-body text-text"
        >
          {rest}건 더 보기
        </button>
      )}
    </section>
  )
}
