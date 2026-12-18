import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.soilscience.studyguide',
  appName: 'Soil Science-II',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
  },
};

export default config;
