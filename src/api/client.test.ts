import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('toQuery', () => {
  it('빈 값은 빼고 배열은 쉼표로 잇는다', async () => {
    const { toQuery } = await import('./client')
    expect(toQuery({ q: '', scope: 'campus', categories: ['공모전', '봉사'], grade: null })).toBe(
      '?scope=campus&categories=%EA%B3%B5%EB%AA%A8%EC%A0%84%2C%EB%B4%89%EC%82%AC',
    )
    expect(toQuery({ closed: false, page: 2 })).toBe('?closed=false&page=2')
    expect(toQuery({ categories: [] })).toBe('')
  })
})

describe('apiGet', () => {
  // API 주소는 모듈을 불러올 때 읽으므로 테스트마다 새로 불러온다.
  beforeEach(() => vi.resetModules())
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.resetModules()
  })

  it('서버 에러를 code와 message로 돌려준다', async () => {
    vi.stubEnv('VITE_API_URL', 'https://api.test/api/v1')
    const fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ code: 'NOT_FOUND', message: '공지를 찾을 수 없습니다.' }), {
        status: 404,
      }),
    )
    vi.stubGlobal('fetch', fetch)
    const { apiGet, ApiError } = await import('./client')

    const error = await apiGet('/notices/x').catch((e) => e)
    expect(fetch).toHaveBeenCalledWith('https://api.test/api/v1/notices/x', { headers: undefined })
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: 404, code: 'NOT_FOUND' })
  })

  it('주소가 없으면 요청하지 않는다', async () => {
    vi.stubEnv('VITE_API_URL', '')
    const { apiGet, hasApi } = await import('./client')
    expect(hasApi()).toBe(false)
    await expect(apiGet('/meta')).rejects.toMatchObject({ code: 'NO_API' })
  })
})
