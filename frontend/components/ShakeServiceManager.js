import { NativeModules, Platform } from 'react-native';

const { ShakeDetectionModule } = NativeModules;

/**
 * Manager for shake detection foreground service
 * Works only on Android
 */
class ShakeServiceManager {
  /**
   * Start the shake detection foreground service
   */
  static async startService() {
    if (Platform.OS !== 'android') {
      console.log('[ShakeService] Not available on iOS');
      return false;
    }

    if (!ShakeDetectionModule) {
      console.error('[ShakeService] Native module not available');
      return false;
    }

    try {
      await ShakeDetectionModule.startService();
      console.log('[ShakeService] Service started successfully');
      return true;
    } catch (error) {
      console.error('[ShakeService] Error starting service:', error);
      return false;
    }
  }

  /**
   * Stop the shake detection foreground service
   */
  static async stopService() {
    if (Platform.OS !== 'android') {
      return false;
    }

    if (!ShakeDetectionModule) {
      console.error('[ShakeService] Native module not available');
      return false;
    }

    try {
      await ShakeDetectionModule.stopService();
      console.log('[ShakeService] Service stopped successfully');
      return true;
    } catch (error) {
      console.error('[ShakeService] Error stopping service:', error);
      return false;
    }
  }

  /**
   * Check if service is running
   */
  static async isServiceRunning() {
    if (Platform.OS !== 'android' || !ShakeDetectionModule) {
      return false;
    }

    try {
      return await ShakeDetectionModule.isServiceRunning();
    } catch (error) {
      console.error('[ShakeService] Error checking service status:', error);
      return false;
    }
  }
}

export default ShakeServiceManager;
