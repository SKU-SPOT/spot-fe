import { Link, useParams } from 'react-router'

export default function NoticeDetailPage() {
  const { id } = useParams()

  return (
    <>
      <Link to="/" className="text-body text-text-sub">
        ← 목록
      </Link>
      <h1 className="mt-4 text-heading font-bold">공지 {id}</h1>
    </>
  )
}
