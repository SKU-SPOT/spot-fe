export const KEYWORDS = [
  '장학금',
  '근로·현장실습',
  '취업·진로',
  '자격증·어학',
  '공모전',
  'AI·창업',
  '해외 연수',
  '학습·독서',
  '상담·심리',
  '봉사',
  'FYP',
] as const

/** 대상 범위 표시 이름 */
export const SCOPE_LABEL = {
  campus: '교내',
  mixed: '교내·외부',
  external: '외부',
} as const

export const GRADES = [1, 2, 3, 4] as const

export const SEMESTERS = [1, 2] as const

/**
 * 학과 목록. 공지 분류에서 쓰는 학과 이름과 같아야 제한 공지를 거를 수 있으므로
 * 분류 기준이 정해지면 그 목록을 그대로 넣는다.
 */
export const DEPARTMENTS: string[] = ['소프트웨어학과']
