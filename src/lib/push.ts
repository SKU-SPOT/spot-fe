import type { AlertSettings } from '../stores/profileStore'
import type { Profile } from '../types/profile'

const API_URL = import.meta.env.VITE_PUSH_API_URL
const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY

/** 서버로 보내는 구독 정보. 서버는 endpoint를 키로 저장한다. */
export type PushRegistration = {
  subscription: PushSubscriptionJSON
  profile: Profile
  alerts: Pick<AlertSettings, 'newNotice' | 'deadline3' | 'deadline1'>
}

/** 구독을 받을 서버 주소와 키가 설정되어 있는지 */
export function hasPushServer(): boolean {
  return Boolean(API_URL && VAPID_PUBLIC_KEY)
}

/** 서버가 있고 브라우저가 푸시를 지원하는지 */
export function isPushAvailable(): boolean {
  return hasPushServer() && 'serviceWorker' in navigator && 'PushManager' in window
}

function toUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padded = (base64 + '='.repeat((4 - (base64.length % 4)) % 4))
    .replace(/-/g, '+')
    .replace(/_/g, '/')
  const raw = atob(padded)
  const bytes = new Uint8Array(new ArrayBuffer(raw.length))
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
  return bytes
}

async function getRegistration(): Promise<ServiceWorkerRegistration> {
  // 개발 서버에는 서비스 워커가 없으므로 ready 대신 등록 여부를 바로 확인한다.
  const registration = await navigator.serviceWorker.getRegistration()
  if (!registration) throw new Error('서비스 워커가 등록되지 않았습니다.')
  return registration
}

export async function subscribe(): Promise<PushSubscription> {
  const { pushManager } = await getRegistration()
  const existing = await pushManager.getSubscription()
  if (existing) return existing
  return pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: toUint8Array(VAPID_PUBLIC_KEY!),
  })
}

/** 구독을 해제하고 해제한 endpoint를 돌려준다. 구독이 없었으면 null. */
export async function unsubscribe(): Promise<string | null> {
  const { pushManager } = await getRegistration()
  const subscription = await pushManager.getSubscription()
  if (!subscription) return null
  await subscription.unsubscribe()
  return subscription.endpoint
}

async function request(method: 'PUT' | 'DELETE', body: unknown) {
  const res = await fetch(`${API_URL}/push/subscriptions`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`푸시 구독 요청 실패: ${res.status}`)
}

export function saveRegistration(registration: PushRegistration) {
  return request('PUT', registration)
}

export function deleteRegistration(endpoint: string) {
  return request('DELETE', { endpoint })
}
