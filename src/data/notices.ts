import type { Notice } from '../types/notice'
import { mockNotices } from './mock/notices'

// 크롤링 결과 형식이 정해지면 이 함수에서 실제 데이터를 불러온다.
export async function fetchNotices(): Promise<Notice[]> {
  return mockNotices
}
