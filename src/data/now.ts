import { MOCK_BASE_DATE } from './mock/notices'

/**
 * 마감 계산 기준 시각. 예시 데이터를 쓰는 동안에는 수집일 오전 9시로 고정해
 * D-day가 실제 공지를 확인한 시점과 같게 보이도록 한다.
 */
export function getNow(): Date {
  return new Date(`${MOCK_BASE_DATE}T09:00:00+09:00`)
}
