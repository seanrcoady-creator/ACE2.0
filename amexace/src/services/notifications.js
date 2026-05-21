let PushNotifications, LocalNotifications;
try {
  PushNotifications = (await import('@capacitor/push-notifications')).PushNotifications;
} catch {
  PushNotifications = { requestPermissions: async () => ({ receive: 'denied' }), register: async () => {}, addListener: () => {} };
}
try {
  LocalNotifications = (await import('@capacitor/local-notifications')).LocalNotifications;
} catch {
  LocalNotifications = { requestPermissions: async () => ({ display: 'denied' }), schedule: async () => {} };
}

const isNative = () => window.Capacitor?.isNativePlatform?.();

// ── Local notification for year-limit reset reminder ─────────────────────────
export async function scheduleYearResetReminder(nextYear) {
  if (!isNative()) {
    // Web: use browser Notification API (requires permission already granted)
    if (Notification.permission === 'granted') {
      const jan1 = new Date(`${nextYear}-01-01T09:00:00`);
      // Browser doesn't support future scheduling — just confirm immediately
      new Notification('AmexAce Jackpot Resumes!', {
        body: `The $5M jackpot pool is open again. Get out there! 🏌️`,
        icon: '/icons/icon-192.png',
      });
    } else {
      await Notification.requestPermission();
    }
    return;
  }

  try {
    // Request local notification permission
    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return;

    const jan1 = new Date(`${nextYear}-01-01T09:00:00`);

    await LocalNotifications.schedule({
      notifications: [
        {
          id: 1001,
          title: 'AmexAce Jackpot Resumes! 🏌️',
          body: `The $5M annual jackpot pool has reset. Every par-3 is now in play — get on the course!`,
          schedule: { at: jan1 },
          sound: 'default',
          smallIcon: 'ic_notification',
          iconColor: '#016FD0',
        },
      ],
    });
  } catch (err) {
    console.warn('Failed to schedule notification:', err);
  }
}

// ── Push notification registration (call once on app boot) ───────────────────
export async function registerPushNotifications() {
  if (!isNative()) return null;

  try {
    const perm = await PushNotifications.requestPermissions();
    if (perm.receive !== 'granted') return null;

    await PushNotifications.register();

    // Return the device token via a Promise
    return new Promise((resolve) => {
      PushNotifications.addListener('registration', (token) => {
        resolve(token.value);
      });
      PushNotifications.addListener('registrationError', () => resolve(null));
    });
  } catch {
    return null;
  }
}

