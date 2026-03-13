import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import api from '../services/api';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Email & Password enter pannunga');
      return;
    }
    try {
      setLoading(true);
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data.data || {};

      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('authUser', JSON.stringify(user));

      router.replace('/home');
    } catch (err) {
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#0F172A' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          
          <View style={styles.container}>
            
            {/* TOP SOS ICON */}
            <View style={styles.logoWrapper}>
              <Svg width={60} height={60} viewBox="0 0 24 24">
                <Circle cx="12" cy="12" r="11" stroke="#EF4444" strokeWidth="2" fill="none" />
                <Path
                  d="M12 7V13"
                  stroke="#EF4444"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <Circle cx="12" cy="17" r="1.5" fill="#EF4444" />
              </Svg>
            </View>

            <Text style={styles.title}>SafeWalk</Text>
            <Text style={styles.subtitle}>Stay Safe. Stay Connected.</Text>

            {/* EMAIL INPUT */}
            <View style={styles.inputWrapper}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Path
                  d="M4 4H20V20H4V4Z"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  fill="none"
                />
                <Path
                  d="M4 6L12 13L20 6"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  fill="none"
                />
              </Svg>

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#64748B"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* PASSWORD INPUT */}
            <View style={styles.inputWrapper}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Rect
                  x="5"
                  y="11"
                  width="14"
                  height="9"
                  rx="2"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  fill="none"
                />
                <Path
                  d="M8 11V8a4 4 0 018 0v3"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  fill="none"
                />
              </Svg>

              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#64748B"
                secureTextEntry={secure}
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity onPress={() => setSecure(!secure)}>
                {secure ? (
                  <Svg width={22} height={22} viewBox="0 0 24 24">
                    <Path
                      d="M1 12C3 7 7 4 12 4s9 3 11 8c-2 5-6 8-11 8S3 17 1 12Z"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <Circle cx="12" cy="12" r="3" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
                  </Svg>
                ) : (
                  <Svg width={22} height={22} viewBox="0 0 24 24">
                    <Path
                      d="M3 3L21 21"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                    />
                  </Svg>
                )}
              </TouchableOpacity>
            </View>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>LOGIN</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace('/register')}>
              <Text style={styles.footer}>
                Don’t have account? <Text style={styles.link}>Register</Text>
              </Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = {

  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },

  logoWrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 40,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },

  input: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 10,
    color: '#FFFFFF',
    fontSize: 15,
  },

  button: {
    backgroundColor: '#EF4444',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#EF4444',
    shadowOpacity: 0.4,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },

  footer: {
    marginTop: 25,
    textAlign: 'center',
    color: '#94A3B8',
  },

  link: {
    color: '#EF4444',
    fontWeight: '700',
  },
};
