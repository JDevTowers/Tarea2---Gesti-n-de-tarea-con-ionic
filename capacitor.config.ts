import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gestiontienda.app',
  appName: 'gestion-tienda',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;