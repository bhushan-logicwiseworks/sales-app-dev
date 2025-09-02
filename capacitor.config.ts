import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aboutluiscabrera.salesanswers',
  appName: 'Sales Answer',
  webDir: 'docs',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
    cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: false,
      launchFadeOutDuration: 500,
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      backgroundColor: "#FAFAFA",
      splashFullScreen: true,
      splashImmersive: true,
    },
    CapacitorHttp: {
      enabled: true,
    }
  },
  ios: {
    handleApplicationNotifications: false,
  },
  android: {
    useLegacyBridge: true,
  },

};

export default config;
