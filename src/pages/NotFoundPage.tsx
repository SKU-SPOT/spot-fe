import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-heading font-bold">페이지를 찾을 수 없습니다</h1>
      <Link to="/" className="mt-4 inline-block text-primary underline">
        공지 목록으로
      </Link>
    </>
  )
}
