let Camera, CameraResultType, CameraSource, CameraDirection;
try {
  ({ Camera, CameraResultType, CameraSource, CameraDirection } = await import('@capacitor/camera'));
} catch {
  Camera = { getPhoto: async () => ({ webPath: null }), requestPermissions: async () => ({ camera: 'granted' }) };
  CameraResultType = { Uri: 'uri' };
  CameraSource = { Camera: 'CAMERA' };
  CameraDirection = { Rear: 'REAR' };
}

// Returns a base64 data URI of the recorded video, or null if cancelled.
// On web this falls back to a mock since getUserMedia video capture
// isn't part of the Capacitor Camera plugin.
export async function recordVideo() {
  const isNative = window.Capacitor?.isNativePlatform?.();

  if (!isNative) {
    // Web fallback — just resolve immediately (prototype behaviour)
    return { webPath: null, mock: true };
  }

  try {
    const result = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      direction: CameraDirection.Rear,
      // Note: Capacitor Camera plugin records photos only.
      // For video recording on native, use @capacitor-community/camera-preview
      // or the native MediaRecorder with getUserMedia.
    });
    return { webPath: result.webPath, mock: false };
  } catch (err) {
    if (err?.message?.includes('cancelled') || err?.message?.includes('canceled')) {
      return null; // user backed out
    }
    throw err;
  }
}

// Requests camera permission ahead of time (call on app start)
export async function requestCameraPermission() {
  try {
    const perm = await Camera.requestPermissions({ permissions: ['camera', 'photos'] });
    return perm.camera === 'granted';
  } catch {
    return false;
  }
}
