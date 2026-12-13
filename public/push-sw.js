// 서버가 보낸 푸시를 알림으로 띄운다. 데이터 형식: { title, body, url }
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {}
  event.waitUntil(
    self.registration.showNotification(data.title || 'SPOT', {
      body: data.body,
      icon: '/pwa-192x192.png',
      data: { url: data.url || '/' },
    }),
  )
})

// 알림을 누르면 열려 있는 SPOT 창에서 해당 공지로 이동하고, 없으면 새로 연다.
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url || '/'
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      const client = windows.find((w) => 'focus' in w)
      if (client) {
        client.navigate(url)
        return client.focus()
      }
      return self.clients.openWindow(url)
    }),
  )
})
