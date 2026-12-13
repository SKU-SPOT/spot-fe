// SPOT API 호출. 주소는 VITE_API_URL (예: https://spot-api.onrender.com/api/v1)
const API_URL = import.meta.env.VITE_API_URL

export function hasApi(): boolean {
  return Boolean(API_URL)
}

/** API가 돌려준 에러. code는 서버의 에러 코드(NOT_FOUND 등) */
export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.status = status
    this.code = code
  }
}

type Params = Record<string, string | number | boolean | string[] | null | undefined>

/** 값이 없거나 빈 배열인 조건은 주소에 넣지 않는다. 배열은 쉼표로 잇는다. */
export function toQuery(params: Params = {}): string {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue
    if (Array.isArray(value)) {
      if (value.length) query.set(key, value.join(','))
    } else {
      query.set(key, String(value))
    }
  }
  const text = query.toString()
  return text ? `?${text}` : ''
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new ApiError(0, 'NO_API', 'API 주소가 설정되지 않았습니다.')
  const res = await fetch(`${API_URL}${path}`, init)
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(res.status, body?.code ?? 'ERROR', body?.message ?? res.statusText)
  }
  return res.status === 204 || res.status === 202 ? (undefined as T) : res.json()
}

export function apiGet<T>(path: string, params?: Params, headers?: HeadersInit): Promise<T> {
  return request<T>(`${path}${toQuery(params)}`, { headers })
}

export function apiSend(method: 'PUT' | 'POST' | 'DELETE', path: string, body: unknown) {
  return request<void>(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}
