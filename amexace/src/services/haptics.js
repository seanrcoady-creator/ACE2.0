let Haptics, ImpactStyle, NotificationType;
try {
  ({ Haptics, ImpactStyle, NotificationType } = await import('@capacitor/haptics'));
} catch {
  Haptics = { impact: async () => {}, notification: async () => {} };
  ImpactStyle = { Heavy: 'HEAVY', Medium: 'MEDIUM', Light: 'LIGHT' };
  NotificationType = { Success: 'SUCCESS', Error: 'ERROR', Warning: 'WARNING' };
}

// Falls back to navigator.vibrate on web
const isNative = () => typeof window !== 'undefined' && window.Capacitor?.isNativePlatform?.();

export const haptics = {
  async arrival() {
    if (isNative()) {
      // Double thud — "you've arrived"
      await Haptics.impact({ style: ImpactStyle.Heavy });
      await delay(120);
      await Haptics.impact({ style: ImpactStyle.Heavy });
    } else {
      navigator.vibrate?.([200, 100, 200]);
    }
  },

  async success() {
    if (isNative()) {
      await Haptics.notification({ type: NotificationType.Success });
    } else {
      navigator.vibrate?.([100]);
    }
  },

  async error() {
    if (isNative()) {
      await Haptics.notification({ type: NotificationType.Error });
    } else {
      navigator.vibrate?.([50, 50, 50]);
    }
  },

  async light() {
    if (isNative()) {
      await Haptics.impact({ style: ImpactStyle.Light });
    }
  },

  async medium() {
    if (isNative()) {
      await Haptics.impact({ style: ImpactStyle.Medium });
    }
  },
};

const delay = (ms) => new Promise(r => setTimeout(r, ms));
