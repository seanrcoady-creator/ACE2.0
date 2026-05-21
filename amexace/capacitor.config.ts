import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.amex.ace',
  appName: 'AmexAce',
  webDir: 'dist',
  plugins: {
    Geolocation: {
      // Allows background location updates on iOS (needed for tee-box detection
      // when the screen is off). Must also add UIBackgroundModes → location in Info.plist.
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#016FD0',
      sound: 'beep.wav',
    },
  },
  ios: {
    backgroundColor: '#00175A',
    contentInset: 'always',
    scrollEnabled: false,
    // ── Info.plist keys required for GPS + camera + notifications ──────────
    // Add these manually in Xcode → AmexAce → Info tab, or via ios/App/App/Info.plist:
    //
    // NSLocationWhenInUseUsageDescription
    //   "AmexAce detects when you arrive at a par-3 tee box."
    //
    // NSLocationAlwaysAndWhenInUseUsageDescription
    //   "AmexAce monitors nearby par-3 holes in the background so you never miss an ace opportunity."
    //
    // NSLocationAlwaysUsageDescription
    //   "AmexAce monitors nearby par-3 holes in the background."
    //
    // NSCameraUsageDescription
    //   "AmexAce uses your camera to record hole-in-one shots."
    //
    // NSPhotoLibraryUsageDescription
    //   "AmexAce saves your ace recordings to your photo library."
    //
    // UIBackgroundModes → ["location"]
  },
  android: {
    backgroundColor: '#00175A',
    // ── AndroidManifest.xml permissions required ─────────────────────────────
    // Add inside <manifest> in android/app/src/main/AndroidManifest.xml:
    //
    // <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    // <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    // <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
    // <uses-permission android:name="android.permission.CAMERA" />
    // <uses-permission android:name="android.permission.VIBRATE" />
    // <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
    // <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
  },
};

export default config;
