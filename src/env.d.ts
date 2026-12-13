interface ImportMetaEnv {
  /** SPOT API 주소. /api/v1까지 (예: https://spot-api.onrender.com/api/v1) */
  readonly VITE_API_URL?: string
  /** 웹 푸시 VAPID 공개 키 */
  readonly VITE_VAPID_PUBLIC_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
