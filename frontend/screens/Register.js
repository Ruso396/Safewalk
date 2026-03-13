import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import api from '../services/api';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

export default function RegisterScreen() {

  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [photo, setPhoto] = useState(null);
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Gallery permission venum');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7
    });

    if (!result.canceled && result.assets?.length) {
      setPhoto(result.assets[0]);
    }
  };

  const handleRegister = async () => {
    if (!name || !email || !mobile || !password) {
      alert('Ella fields um fill pannunga');
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('mobile', mobile);
      formData.append('password', password);

      if (photo) {
        formData.append('profile_photo', {
          uri: photo.uri,
          name: photo.fileName || 'profile.jpg',
          type: photo.mimeType || 'image/jpeg'
        });
      }

      await api.post('/auth/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert('Registered successfully');
      router.replace('/login');

    } catch (err) {
      alert('Registration failed');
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

            {/* SOS TOP ICON */}
            <View style={styles.logoWrapper}>
              <Svg width={60} height={60} viewBox="0 0 24 24">
                <Circle cx="12" cy="12" r="11" stroke="#EF4444" strokeWidth="2" fill="none" />
                <Path d="M12 7V13" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                <Circle cx="12" cy="17" r="1.5" fill="#EF4444" />
              </Svg>
            </View>

            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Setup your emergency profile</Text>

            {/* NAME */}
            <View style={styles.inputWrapper}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Circle cx="12" cy="8" r="4" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
                <Path d="M4 20c2-4 14-4 16 0" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
              </Svg>

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#64748B"
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* EMAIL */}
            <View style={styles.inputWrapper}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Path d="M4 4H20V20H4V4Z" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
                <Path d="M4 6L12 13L20 6" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
              </Svg>

              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#64748B"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* MOBILE */}
            <View style={styles.inputWrapper}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Rect x="7" y="2" width="10" height="20" rx="2" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
                <Circle cx="12" cy="18" r="1" fill="#94A3B8"/>
              </Svg>

              <TextInput
                style={styles.input}
                placeholder="Mobile Number"
                placeholderTextColor="#64748B"
                keyboardType="phone-pad"
                value={mobile}
                onChangeText={setMobile}
              />
            </View>

            {/* PASSWORD */}
            <View style={styles.inputWrapper}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Rect x="5" y="11" width="14" height="9" rx="2" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
                <Path d="M8 11V8a4 4 0 018 0v3" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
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
                    <Path d="M1 12C3 7 7 4 12 4s9 3 11 8c-2 5-6 8-11 8S3 17 1 12Z"
                      stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
                    <Circle cx="12" cy="12" r="3"
                      stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
                  </Svg>
                ) : (
                  <Svg width={22} height={22} viewBox="0 0 24 24">
                    <Path d="M3 3L21 21" stroke="#94A3B8" strokeWidth="1.5"/>
                  </Svg>
                )}
              </TouchableOpacity>
            </View>

            {/* PHOTO UPLOAD */}
            <TouchableOpacity style={styles.photoWrapper} onPress={pickImage}>
              {photo ? (
                <Image source={{ uri: photo.uri }} style={styles.profileImage}/>
              ) : (
                <Svg width={40} height={40} viewBox="0 0 24 24">
                  <Circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" fill="none"/>
                  <Path d="M12 8V16M8 12H16"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeLinecap="round"/>
                </Svg>
              )}
              <Text style={styles.photoText}>
                {photo ? 'Change Photo' : 'Upload Profile Photo'}
              </Text>
            </TouchableOpacity>

            {/* REGISTER BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color="#fff"/>
                : <Text style={styles.buttonText}>REGISTER</Text>}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace('/login')}>
              <Text style={styles.footer}>
                Already have account? <Text style={styles.link}>Login</Text>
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
    fontSize: 26,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 30,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 16,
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

  photoWrapper: {
    alignItems: 'center',
    marginVertical: 18,
  },

  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },

  photoText: {
    color: '#EF4444',
    fontWeight: '700',
    marginTop: 8,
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
