interface ImportMetaEnv {
  /** 푸시 구독을 저장하는 서버 주소 */
  readonly VITE_PUSH_API_URL?: string
  /** 웹 푸시 VAPID 공개 키 */
  readonly VITE_VAPID_PUBLIC_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
