import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Alert } from 'react-native';
import ShakeServiceManager from './ShakeServiceManager';
import styles from './styles';

export default function ShakeServiceToggle() {
  const [isRunning, setIsRunning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkServiceStatus();
  }, []);

  const checkServiceStatus = async () => {
    if (Platform.OS !== 'android') {
      return;
    }
    
    try {
      const running = await ShakeServiceManager.isServiceRunning();
      setIsRunning(running);
    } catch (error) {
      console.error('[ShakeServiceToggle] Error checking status:', error);
    }
  };

  const handleToggle = async () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Not Available', 'Background shake detection is only available on Android.');
      return;
    }

    setIsLoading(true);

    try {
      if (isRunning) {
        const stopped = await ShakeServiceManager.stopService();
        if (stopped) {
          setIsRunning(false);
          Alert.alert('Service Stopped', 'Background shake detection has been stopped.');
        }
      } else {
        const started = await ShakeServiceManager.startService();
        if (started) {
          setIsRunning(true);
          Alert.alert(
            'Service Started',
            'Background shake detection is now active. Shake your phone 2-3 times to launch the app, even when locked or closed.'
          );
        } else {
          Alert.alert(
            'Error',
            'Failed to start service. Please ensure all permissions are granted.'
          );
        }
      }
    } catch (error) {
      console.error('[ShakeServiceToggle] Error toggling service:', error);
      Alert.alert('Error', 'Failed to toggle service. Please try again.');
    } finally {
      setIsLoading(false);
      // Refresh status after a delay
      setTimeout(checkServiceStatus, 1000);
    }
  };

  if (Platform.OS !== 'android') {
    return null;
  }

  return (
    <View style={localStyles.container}>
      <Text style={localStyles.title}>Background Shake Detection</Text>
      <Text style={localStyles.description}>
        {isRunning
          ? 'Active: Shake your phone 2-3 times to launch the app, even when locked or closed.'
          : 'Inactive: Enable to detect shakes when app is closed or screen is locked.'}
      </Text>
      
      <TouchableOpacity
        style={[
          localStyles.button,
          isRunning ? localStyles.buttonStop : localStyles.buttonStart,
          isLoading && localStyles.buttonDisabled,
        ]}
        onPress={handleToggle}
        disabled={isLoading}
      >
        <Text style={localStyles.buttonText}>
          {isLoading ? 'Loading...' : isRunning ? 'Stop Service' : 'Start Service'}
        </Text>
      </TouchableOpacity>

      {isRunning && (
        <Text style={localStyles.note}>
          Note: A persistent notification will appear while the service is running.
        </Text>
      )}
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    margin: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonStart: {
    backgroundColor: '#8B0000',
  },
  buttonStop: {
    backgroundColor: '#666',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  note: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 8,
  },
});
