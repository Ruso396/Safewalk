import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, Alert, Dimensions, DeviceEventEmitter } from 'react-native'; // DeviceEventEmitter added
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import styles from '../components/styles';
import { API_ORIGIN } from '../config/api';

const { width } = Dimensions.get('window');

const THEME = {
  primaryRed: '#f51414',
  successGreen: '#10B981',
  primaryDark: '#1E3A8A',
  primaryLight: '#4338CA',
  bgGray: '#F9FAFB'
};

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedEmail, setEditedEmail] = useState('');
  const [editedMobile, setEditedMobile] = useState('');
  const [editedPhoto, setEditedPhoto] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const rawUser = await AsyncStorage.getItem('authUser');
      if (rawUser) {
        const userData = JSON.parse(rawUser);
        setUser(userData);
        setEditedName(userData.name || '');
        setEditedEmail(userData.email || '');
        setEditedMobile(userData.mobile || '');
      }
    } catch (err) {
      console.log('Failed to load user', err);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'We need access to your photos.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1]
    });
    if (!result.canceled && result.assets?.length) {
      setEditedPhoto(result.assets[0]);
    }
  };

  async function handleUpdate() {
    if (!editedName.trim() || !editedEmail.trim() || !editedMobile.trim()) {
      Alert.alert("Missing fields", "Please fill all fields");
      return;
    }

    try {
      let profilePhotoPath = user?.profile_photo;

      if (editedPhoto) {
        const formData = new FormData();

        formData.append("photo", {
          uri: editedPhoto.uri,
          type: "image/jpeg",
          name: "profile.jpg",
        });

        const uploadRes = await fetch(`${API_ORIGIN}/upload-profile-photo`, {
          method: "POST",
          headers: {
            "Content-Type": "multipart/form-data",
          },
          body: formData,
        });

        const uploadData = await uploadRes.json();

        if (uploadData.photoPath) {
          profilePhotoPath = uploadData.photoPath;
        }
      }

      const updatedUser = {
        ...user,
        name: editedName.trim(),
        email: editedEmail.trim(),
        mobile: editedMobile.trim(),
        profile_photo: profilePhotoPath,
      };

      await AsyncStorage.setItem("authUser", JSON.stringify(updatedUser));

      setUser(updatedUser);
      setIsEditing(false);

      DeviceEventEmitter.emit("userProfileUpdated", updatedUser);

      Alert.alert("Success", "Profile updated successfully");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Profile update failed");
    }
  }

  const profileUri = editedPhoto ? editedPhoto.uri : 
    (user?.profile_photo
      ? (user.profile_photo.startsWith('http') || user.profile_photo.startsWith('file')
          ? user.profile_photo
          : `${API_ORIGIN}${user.profile_photo}`)
      : null);

  const initials = user?.name ? user.name.split(' ').map((p) => p[0]).join('').toUpperCase() : 'SW';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* UI remains same as your previous attractive design */}
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <View style={styles.profileImageContainer}>
          {profileUri ? (
            <Image source={{ uri: profileUri }} style={styles.profileImageLarge} />
          ) : (
            <LinearGradient colors={[THEME.primaryDark, THEME.primaryLight]} style={styles.profileImageLarge}>
              <Text style={styles.profileImageText}>{initials}</Text>
            </LinearGradient>
          )}
          
          {isEditing && (
            <TouchableOpacity 
              style={{
                position: 'absolute',
                bottom: 5,
                right: 5,
                backgroundColor: '#fff',
                borderRadius: 20,
                padding: 8,
                elevation: 5,
                shadowColor: '#000',
                shadowOpacity: 0.2,
                shadowRadius: 5,
                shadowOffset: { width: 0, height: 2 },
              }}
              onPress={pickImage}
            >
              <Ionicons name="camera" size={22} color={THEME.primaryRed} />
            </TouchableOpacity>
          )}
        </View>

        {!isEditing && (
          <View style={{ alignItems: 'center', marginTop: 15 }}>
            <Text style={{ fontSize: 26, fontWeight: '800', color: '#111827' }}>{user?.name || 'User'}</Text>
            <Text style={{ fontSize: 16, color: '#6B7280', marginTop: 4 }}>{user?.email}</Text>
          </View>
        )}
      </View>

      <View style={{ paddingHorizontal: 25, marginTop: 30 }}>
        {isEditing ? (
          <View>
            <View style={styles.inputWrapper}>
              <Text style={styles.profileLabel}>Full Name</Text>
              <TextInput style={styles.profileInput} value={editedName} onChangeText={setEditedName} />
            </View>
            <View style={styles.inputWrapper}>
              <Text style={styles.profileLabel}>Email Address</Text>
              <TextInput style={styles.profileInput} value={editedEmail} onChangeText={setEditedEmail} keyboardType="email-address" />
            </View>
            <View style={styles.inputWrapper}>
              <Text style={styles.profileLabel}>Mobile Number</Text>
              <TextInput style={styles.profileInput} value={editedMobile} onChangeText={setEditedMobile} keyboardType="phone-pad" />
            </View>

            <View style={{ flexDirection: 'row', gap: 15, marginTop: 30 }}>
              <TouchableOpacity style={[styles.modernBtn, { backgroundColor: '#F3F4F6', flex: 1 }]} onPress={() => setIsEditing(false)}>
                <Text style={{ color: '#374151', fontWeight: '700' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modernBtn, { backgroundColor: THEME.successGreen, flex: 2 }]} onPress={handleUpdate}>
                <Ionicons name="checkmark-circle" size={20} color="#fff" style={{ marginRight: 8 }} />
                <Text style={{ color: '#fff', fontWeight: '700' }}>Save Updates</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View>
            <View style={styles.detailRow}>
              <Ionicons name="call-outline" size={20} color="#6B7280" />
              <Text style={styles.detailText}>{user?.mobile || 'Not set'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#6B7280" />
              <Text style={styles.detailText}>Verified Account</Text>
            </View>
            <TouchableOpacity 
              style={[styles.modernBtn, { backgroundColor: THEME.primaryRed, marginTop: 40 }]} 
              onPress={() => setIsEditing(true)}
            >
              <Ionicons name="create-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}