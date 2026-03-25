import { Alert, Linking, Platform, Text, TouchableOpacity, View, ToastAndroid, Vibration, Image, Animated, PermissionsAndroid, ActivityIndicator } from "react-native";
import styles from "./styles";
import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Accelerometer } from 'expo-sensors';
import { Asset } from 'expo-asset';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from './voiceRecognitionSafe';
import api from "../services/api";


const VOICE_TRIGGER_KEYWORD = 'help';

// Static assets for quick action icons
const WHATSAPP_ICON = Asset.fromModule(require('../assets/WhatsApp.svg.webp')).uri;
const SMS_ICON = require('../assets/Google_Messages_icon_(2022).svg.png');

export default function SosScreen() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [shakeEnabled] = useState(true);
  const [voiceListening, setVoiceListening] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [contactsLoaded, setContactsLoaded] = useState(false);
  
  // Animation value
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Shake detection refs
  const shakeCount = useRef(0);
  const lastShakeTime = useRef(0);
  const lastAcceleration = useRef({ x: 0, y: 0, z: 0 });
  const isProcessingShake = useRef(false);
  const isProcessingVoice = useRef(false);
  const busyRef = useRef(false);
  const primaryContactRef = useRef(null);

  useEffect(() => {
    busyRef.current = busy;
  }, [busy]);

  const loadContacts = async () => {
    try {
      const res = await api.get("/contacts");
      const contactsData = res.data?.data || [];
      const list = contactsData.map((c) => ({
        id: String(c.id),
        name: c.contact_name,
        phone: c.contact_number,
        primary: true,
      }));
      setContacts(list);
    } catch (err) {
      if (err?.response?.status === 401) {
        await AsyncStorage.removeItem('authToken');
        await AsyncStorage.removeItem('authUser');
        Alert.alert("Session expired", "Please log in again.");
        router.replace('/login');
        return;
      }
      console.log("Contact load error", err);
    } finally {
      setContactsLoaded(true);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log("Location permission denied");
      }
    })();
  }, []);

  const primaryContact = contacts.length > 0 ? contacts[0] : null;
  primaryContactRef.current = primaryContact;

  // SOS Button Animation logic
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [scaleAnim]);

  // Unified Call Logic - Used for Voice, Shake, and Button Tap
  const triggerEmergencyCall = useCallback(() => {
    const contact = primaryContactRef.current;
    if (!contact?.phone) {
      Alert.alert('No Contact', 'Add an emergency contact first to use the SOS feature.');
      return;
    }

    // Format phone number correctly
    let phone = contact.phone.replace(/\s+/g, '').replace(/[^0-9+]/g, '');
    if (!phone.startsWith('+')) {
      if (phone.startsWith('0')) phone = phone.substring(1);
      phone = '+91' + phone; // Defaulting to India, change if needed
    }

    const telUrl = `tel:${phone}`;
    
    // Vibrate for feedback
    if (Platform.OS === 'android') {
      Vibration.vibrate([0, 200, 100, 200]);
      ToastAndroid.show('Opening Dialer...', ToastAndroid.SHORT);
    }

    Linking.openURL(telUrl).catch((err) => {
      Alert.alert('Error', 'Unable to open phone dialer.');
      console.error('Call Error:', err);
    });
  }, []);

  const sendSMS = async () => {
    if (!contactsLoaded) return;

    if (!primaryContact) {
      Alert.alert("No Contact", "Please add an emergency contact first.");
      return;
    }

    let phone = primaryContact.phone
      .replace(/\s+/g, '')
      .replace(/[^0-9+]/g, '');

    if (!phone.startsWith('+')) {
      if (phone.startsWith('0')) {
        phone = phone.substring(1);
      }

      phone = '+91' + phone;
    }

    let message = "Emergency! I need help.";

    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Lowest,
      });

      if (location && location.coords) {
        const { latitude, longitude } = location.coords;
        const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;

        message =
`Emergency! I need help.

My location:
${mapsLink}`;
      }
    } catch (err) {
      console.log("Location fetch failed", err);
    }

    const smsUrl = `sms:${phone}?body=${encodeURIComponent(message)}`;

    try {
      const supported = await Linking.canOpenURL(smsUrl);

      if (supported) {
        await Linking.openURL(smsUrl);
      } else {
        Alert.alert("Error", "SMS application not available");
      }
    } catch (error) {
      Alert.alert("Error", "Unable to open SMS application");
    }
  };

  const sendSMSToBackend = async () => {
    try {
      if (!primaryContact) return;

      let phone = primaryContact.phone
        .replace(/\s+/g, '')
        .replace(/[^0-9+]/g, '');

      if (!phone.startsWith('+')) {
        if (phone.startsWith('0')) phone = phone.substring(1);
        phone = '+91' + phone;
      }

      let message = "Emergency! I need help.";

      const location = await acquireLocation();

      if (location?.coords) {
        const { latitude, longitude } = location.coords;
        message += `\nhttps://maps.google.com/?q=${latitude},${longitude}`;
      }

      console.log("Calling backend API...");

      await api.post("/send-sms", {
        phone,
        message
      });

      console.log("SMS sent via Twilio");

      Alert.alert("Success", "SMS sent successfully via Twilio");
    } catch (err) {
      console.log("Backend SMS error", err);
      Alert.alert("Error", "Failed to send SMS");
    }
  };

  const handleVoiceResult = useCallback((event) => {
    if (!event?.results?.length) return;
    const text = event.results.map(r => r.transcript).join(' ').toLowerCase().trim();
    const matched =
      text.includes("help") ||
      text.includes("hello") ||
      text.includes("help me") ||
      text.includes("save me");
    if (matched && !isProcessingVoice.current && !busyRef.current) {
      console.log("Voice trigger detected");

      isProcessingVoice.current = true;

      sendSMSToBackend();

      setTimeout(() => {
        isProcessingVoice.current = false;
      }, 2000);
    }
  }, [sendSMSToBackend]);

  useSpeechRecognitionEvent('result', handleVoiceResult);
  useSpeechRecognitionEvent('start', () => setVoiceListening(true));
  useSpeechRecognitionEvent('end', () => setVoiceListening(false));
  useSpeechRecognitionEvent('error', () => setVoiceListening(false));

  useEffect(() => {
    if (!ExpoSpeechRecognitionModule) return;
    let mounted = true;
    const startVoice = async () => {
      try {
        const perms = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
        if (!perms.granted || !mounted) return;
        const available = typeof ExpoSpeechRecognitionModule.isRecognitionAvailable === 'function'
          && ExpoSpeechRecognitionModule.isRecognitionAvailable();
        if (available) {
          ExpoSpeechRecognitionModule.start({
            lang: 'en-US',
            continuous: true,
            interimResults: true,
            contextualStrings: [VOICE_TRIGGER_KEYWORD, 'help me'],
          });
        } else if (mounted) {
          setVoiceListening(false);
        }
      } catch (e) {
        if (__DEV__) console.log('[Voice] Not available:', e?.message);
        if (mounted) setVoiceListening(false);
      }
    };
    startVoice();
    return () => {
      mounted = false;
      try {
        ExpoSpeechRecognitionModule?.abort?.();
      } catch (_) {}
      setVoiceListening(false);
    };
  }, []);

  // Shake detection setup (Modified to Call instead of SMS)
  useEffect(() => {
    if (!shakeEnabled || !contactsLoaded) return;
    let subscription;
    const SHAKE_THRESHOLD = 1.5;
    const SHAKE_TIMEOUT = 2000;
    const MIN_SHAKES = 2;
    const SHAKE_INTERVAL = 500;

    const handleShake = ({ x, y, z }) => {
      if (isProcessingShake.current) return;
      const now = Date.now();
      const { x: lastX, y: lastY, z: lastZ } = lastAcceleration.current;
      const acceleration = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2) + Math.pow(z - lastZ, 2));
      lastAcceleration.current = { x, y, z };

      if (acceleration > SHAKE_THRESHOLD) {
        const timeSinceLastShake = now - lastShakeTime.current;
        if (timeSinceLastShake > SHAKE_TIMEOUT) shakeCount.current = 0;
        if (timeSinceLastShake < SHAKE_INTERVAL || shakeCount.current === 0) {
          shakeCount.current++;
          lastShakeTime.current = now;
          if (Platform.OS === 'android') Vibration.vibrate([0, 300, 100, 300]);
          if (shakeCount.current >= MIN_SHAKES) {
            shakeCount.current = 0;
            isProcessingShake.current = true;

            // Trigger SOS SMS (Twilio) on shake.
            sendSMSToBackend();
            setTimeout(() => {
              isProcessingShake.current = false;
            }, 2000);
          }
        }
      }
    };

    Accelerometer.setUpdateInterval(100);
    subscription = Accelerometer.addListener(handleShake);
    return () => { if (subscription) subscription.remove(); };
  }, [shakeEnabled, contactsLoaded]);

  const getLocationText = (loc) => {
    if (!loc || !loc.coords) return '';
    const { latitude, longitude } = loc.coords;
    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
    return `I need help. My current location:\n${mapsLink}`;
  };

  /** SOS SMS message format for direct send (Android). */
  const getSosSmsMessage = (loc) => {
    if (!loc || !loc.coords) {
      return 'Emergency! I need help.';
    }
    const { latitude, longitude } = loc.coords;
    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
    return `Emergency! I need help.\nMy current location:\n${mapsLink}`;
  };

  const acquireLocation = async (retryCount = 0) => {
    const MAX_RETRIES = 2;
    try {
      let { status } = await Location.getForegroundPermissionsAsync();
      if (status !== 'granted') {
        const { status: newStatus } = await Location.requestForegroundPermissionsAsync();
        if (newStatus !== 'granted') {
          return null;
        }
        status = newStatus;
      }
      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced, timeout: 15000 });
      return location;
    } catch (e) {
      if (retryCount < MAX_RETRIES) {
        await new Promise(r => setTimeout(r, 2000));
        return await acquireLocation(retryCount + 1);
      }
      return null;
    }
  };

  const sendWhatsApp = async () => {
    try {
      if (!primaryContact) {
        Alert.alert("No Contact", "Please add an emergency contact first.");
        return;
      }

      const location = await acquireLocation();
      let locationLink = "";

      if (location && location.coords) {
        const { latitude, longitude } = location.coords;
        locationLink = `https://maps.google.com/?q=${latitude},${longitude}`;
      }

      // Use same API base URL as the rest of the app
      let phone = primaryContact.phone
        .replace(/\s+/g, '')
        .replace(/[^0-9+]/g, '');

      // WhatsApp chatId should not include the '+' sign.
      if (phone.startsWith('+')) phone = phone.substring(1);
      if (phone.startsWith('0')) phone = phone.substring(1);

      // Defaulting to India if no country code.
      if (!phone.startsWith('91')) phone = '91' + phone;

      await api.post("/send-whatsapp", {
        phone,
        location: locationLink,
      });

      Alert.alert("Success", "WhatsApp message sent successfully");

      if (Platform.OS === 'android') {
        ToastAndroid.show('Emergency WhatsApp message requested', ToastAndroid.SHORT);
      }
    } catch (e) {
      console.log("WhatsApp send error", e);
      Alert.alert('Error', 'Failed to send WhatsApp emergency message.');
    }
  };

  if (!contactsLoaded) {
    return (
      <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.sosCard}>
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity style={styles.sosIconButton} onPress={sendWhatsApp} disabled={false}>
            <Image source={{ uri: WHATSAPP_ICON }} style={styles.sosSvgIcon} resizeMode="contain" />
            <Text style={styles.sosIconLabel}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sosIconButton} onPress={sendSMSToBackend} disabled={false}>
            <Image source={SMS_ICON} style={styles.sosSvgIcon} resizeMode="contain" />
            <Text style={styles.sosIconLabel}>SMS</Text>
          </TouchableOpacity>
        </View>

        {/* SOS Animated Button - NOW TRIGGERS CALL */}
        <View style={{ alignItems: 'center', marginVertical: 30 }}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity 
              onPress={triggerEmergencyCall}
              disabled={false}
              activeOpacity={0.7}
              style={{
                width: 160,
                height: 160,
                borderRadius: 80,
                backgroundColor: '#FF0000',
                justifyContent: 'center',
                alignItems: 'center',
                elevation: 12,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.4,
                shadowRadius: 8,
                borderWidth: 5,
                borderColor: 'rgba(255, 255, 255, 0.4)'
              }}
            >
              <Text style={{ 
                color: 'white', 
                fontSize: 36, 
                fontWeight: 'bold',
                letterSpacing: 1
              }}>SOS</Text>
              <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>CALL NOW</Text>
            </TouchableOpacity>
          </Animated.View>
          <Text style={{ color: '#666', marginTop: 15, fontSize: 12, fontWeight: '500' }}>TAP FOR EMERGENCY CALL</Text>
        </View>

        {primaryContact ? (
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.primaryText}>Primary: {primaryContact.name}</Text>
            <Text style={styles.primaryText}>{primaryContact.phone}</Text>
          </View>
        ) : (
          <Text style={styles.warnText}>Add an emergency contact to enable SOS call.</Text>
        )}
        
        {voiceListening && (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444', marginRight: 6 }} />
            <Text style={styles.voiceListeningText}>Listening for "Help"...</Text>
          </View>
        )}
      </View>
    </View>
  );
}
