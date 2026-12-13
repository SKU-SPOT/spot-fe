import { useEffect, useState } from 'react'

/** 값이 멈춘 뒤 delay만큼 지나야 바뀐 값을 돌려준다. 검색어를 칠 때마다 요청하지 않으려고 쓴다. */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}
