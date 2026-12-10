import type { NoticeData } from '../types/notice'

// npm run data로 만든 파일. 수집 데이터를 다시 변환하면 함께 바뀐다.
const DATA_URL = `${import.meta.env.BASE_URL}data/notices.json`

export async function fetchNotices(): Promise<NoticeData> {
  const res = await fetch(DATA_URL)
  if (!res.ok) throw new Error(`공지 데이터를 불러오지 못했습니다 (${res.status})`)
  return res.json()
}
