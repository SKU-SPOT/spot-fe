import { useCallback, useState } from 'react'

export type PushPermission = NotificationPermission | 'unsupported'

function read(): PushPermission {
  return typeof window !== 'undefined' && 'Notification' in window
    ? Notification.permission
    : 'unsupported'
}

export function usePushPermission() {
  const [permission, setPermission] = useState<PushPermission>(read)

  const request = useCallback(async () => {
    if (!('Notification' in window)) return 'unsupported' as const
    const result = await Notification.requestPermission()
    setPermission(result)
    return result
  }, [])

  return { permission, request }
}
