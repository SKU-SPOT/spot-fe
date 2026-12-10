type NavigatorWithStandalone = Navigator & { standalone?: boolean }

/** 홈 화면에 추가한 앱으로 실행했는지 */
export function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as NavigatorWithStandalone).standalone === true
  )
}

/** 아이폰·아이패드. 아이패드 사파리는 맥으로 보이므로 터치 지원으로 구분한다. */
export function isIOS(): boolean {
  const ua = navigator.userAgent
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
}

/**
 * 아이폰은 홈 화면에 추가한 앱에서만 웹 푸시를 받을 수 있다(iOS 16.4 이상).
 * 이 경우 알림을 켜기 전에 홈 화면 추가 안내를 보여 준다.
 */
export function needsInstallForPush(): boolean {
  return isIOS() && !isStandalone()
}
