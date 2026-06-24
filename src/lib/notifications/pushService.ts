class PushService {
  private registered = false

  async register(): Promise<void> {
    if (this.registered) return
    if (!('Notification' in window)) return
    if (!('serviceWorker' in navigator)) return

    try {
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') return

      const registration = await navigator.serviceWorker.ready

      const vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
      if (!vapidKey || vapidKey === 'your-vapid-public-key') return

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: vapidKey,
      })

      // Отправить подписку на сервер (Next.js Route Handler)
      await fetch('/api/push/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription),
      })

      this.registered = true
    } catch {
      // Push не поддерживается или отклонен
    }
  }

  async sendNotification(title: string, body: string): Promise<void> {
    if (!('Notification' in window)) return
    if (Notification.permission !== 'granted') return

    try {
      const registration = await navigator.serviceWorker.ready
      const notifOptions: any = {
        body,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-192x192.png',
        vibrate: [200, 100, 200],
      }
      registration.showNotification(title, notifOptions)
    } catch {
      // ignore
    }
  }
}

export const pushService = new PushService()
